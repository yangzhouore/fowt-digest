/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const { createHash, randomUUID } = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { parseArgs } = require("node:util");
const policy = require("../../.agents/skills/fowt-project-status-review/review-policy.json");

const PROJECTS = "web/data/projects/projects.json";
const EVIDENCE = "web/data/projects/public-evidence.json";
const CHINESE = "web/app/i18n/content-zh.json";
const editable = [PROJECTS, EVIDENCE, CHINESE];
const coverage = new Set(["public_webpage", "public_document"]);
const terminal = new Set(["published", "no-change"]);
const ordered = (a, b) => (a > b) - (a < b);
const read = (file) => JSON.parse(fs.readFileSync(file, "utf8"));
const latest = (values) => values.filter(Boolean).sort(ordered).at(-1) ?? null;
const gitOutput = (root, ...args) => execFileSync("git", args, { cwd: root, encoding: "utf8", maxBuffer: 16 * 1024 * 1024 });
const git = (root, ...args) => gitOutput(root, ...args).trim();
const addDays = (date, days) => new Date(Date.parse(date) + days * 86_400_000).toISOString().slice(0, 10);
const picked = (items, key) => new Map(items.map(item => [item[key], item]));
const hash = (value) => createHash("sha256").update(value).digest("hex");
const fingerprint = (value) => JSON.stringify(value, (key, item) =>
  item && typeof item === "object" && !Array.isArray(item)
    ? Object.fromEntries(Object.keys(item).sort(ordered).map(name => [name, item[name]]))
    : item);
const without = (record, ...keys) => Object.fromEntries(Object.entries(record).filter(([key]) => !keys.includes(key)));

function portfolio(projects, evidence, state, today, { targets = [], full = false, batchSize = policy.maxProjects, triggers = [], backlog } = {}) {
  const projectIds = new Set(projects.projects.map(project => project.id));
  const requested = targets.map(target => {
    const project = projects.projects.find(item => [item.id, item.slug].includes(target));
    assert.ok(project, `Unknown project ${target}`);
    return project.id;
  });
  const triggered = new Set(triggers);
  const evidenceById = picked(evidence.projects, "projectId");
  const sources = picked(projects.sources, "sourceId");
  const inventory = projects.projects.map(project => {
    const record = evidenceById.get(project.id);
    const reviews = [...(record?.reviews ?? [])].sort((a, b) => ordered(b.date, a.date) || ordered(b.id, a.id));
    const latestReview = reviews[0];
    const lastCompletedOn = reviews.find(review => review.outcome === "completed")?.date ?? null;
    const cadence = ["operational", "commissioning"].includes(project.normalizedStatus)
      ? project.normalizedStatus === "commissioning" ? "active" : "operational"
      : ["cancelled", "paused", "lease_or_area_awarded"].includes(project.normalizedStatus) ? "quiet" : "development";
    const seeds = policy.gaps[project.id] ?? [{
      id: "portfolio-refresh", area: "Execution", materiality: "routine", state: "open",
      question: "Has a dated primary disclosure changed the current assessment or any of the six readiness findings?",
      authority: sources.get(project.sourceIds[0])?.publisher ?? "Project developer and competent regulator",
      trigger: "Dated project-specific legal, commercial or physical milestone",
      limitations: latestReview?.limitations ?? "No prior public-source review recorded.",
    }];
    const gaps = seeds.map(seed => {
      const gapId = `${project.id}/${seed.id}`;
      const attempts = state.attempts[gapId] ?? [];
      const originalInspections = seed.sourceId ? reviews.flatMap(review => review.sources)
        .filter(source => source.sourceId === seed.sourceId) : [];
      const lastAttemptOn = latest([...attempts.map(item => item.date), ...originalInspections.map(item => item.accessedDate)]);
      const lastSuccessOn = latest([...attempts.filter(item => item.result !== "unavailable").map(item => item.date),
        ...originalInspections.filter(item => coverage.has(item.material)).map(item => item.accessedDate)]);
      const bySource = Map.groupBy(attempts, attempt => attempt.source);
      const cadenceDays = policy.cadenceDays[seed.cadence ?? cadence];
      const retries = [...bySource.entries()].map(([source, history]) => {
        let failures = 0;
        for (const attempt of history) failures = attempt.result === "unavailable" ? failures + 1 : 0;
        const last = history.at(-1);
        const retryDays = policy.retryDays[Math.min(failures - 1, policy.retryDays.length - 1)];
        return { source, failures, nextDueOn: addDays(last.date, failures ? retryDays : cadenceDays), history };
      });
      const gapState = attempts.at(-1)?.result === "resolved" ? "resolved" : retries.some(item => item.failures) ? "unavailable" : seed.state;
      const nextDueOn = ["resolved", "nonpublic"].includes(gapState) ? null
        : retries.map(item => item.nextDueOn).sort(ordered)[0]
          ?? (seed.state === "open" || !latestReview ? latestReview?.date ?? today : addDays(latestReview.date, cadenceDays));
      const triggeredNow = triggered.has(gapId);
      return { ...without(seed, "id"), projectId: project.id, gapId, state: gapState, triggered: triggeredNow,
        lastAttemptOn, lastSuccessOn, nextDueOn, retries };
    });
    return { projectId: project.id, slug: project.slug, lifecycle: project.normalizedStatus, latestOutcome: latestReview?.outcome ?? null,
      latestReviewOn: latestReview?.date ?? null, lastCompletedOn,
      lastMaterialChangeOn: latest((record?.changes ?? []).map(change => change.date)), gaps };
  });
  for (const id of triggered) assert.ok(inventory.some(project => project.gaps.some(gap => gap.gapId === id)), `Unknown trigger ${id}`);
  const eligible = (gap) => gap.triggered || (gap.nextDueOn !== null && gap.nextDueOn <= today);
  const rank = (gap) => gap.triggered ? 0 : gap.materiality === "critical" && eligible(gap) ? 1
    : gap.state === "open" && eligible(gap) ? 2 : eligible(gap) ? 3 : 4;
  const sortGap = (a, b) => rank(a) - rank(b) || (a.priority ?? Infinity) - (b.priority ?? Infinity)
    || ordered(a.nextDueOn ?? "9999", b.nextDueOn ?? "9999") || ordered(a.gapId, b.gapId);
  const queue = inventory.filter(item => (!requested.length || requested.includes(item.projectId))
    && (!backlog || backlog.includes(item.projectId))).map(item => ({
    ...item, gaps: item.gaps.filter(gap => eligible(gap) || ((full || requested.length) && gap.state !== "nonpublic")).sort(sortGap),
  })).filter(item => item.gaps.length).sort((a, b) => sortGap(a.gaps[0], b.gaps[0]));
  for (const projectId of backlog ?? []) assert.ok(projectIds.has(projectId), `Checkpoint project no longer exists: ${projectId}`);
  return {
    today, budgetMinutes: policy.budgetMinutes, scannedProjects: inventory.length,
    outcomes: Object.fromEntries(["completed", "partial", null].map(outcome => [outcome ?? "unreviewed", inventory.filter(item => item.latestOutcome === outcome).length])),
    selected: queue.slice(0, batchSize), remaining: queue.slice(batchSize).map(item => item.projectId), inventory,
  };
}

function recordAttempt(attempts, entry) {
  if (attempts.some(item => item.date === entry.date && item.source === entry.source && item.result === entry.result
      && item.reference === entry.reference)) return attempts;
  assert.ok(!attempts.length || attempts.at(-1).date <= entry.date, "Use a check date at or after the last recorded attempt");
  return [...attempts, entry];
}

function uniqueNew(before, after, identity, meaning = (item) => without(item, identity)) {
  const existing = new Set(before.map(item => item[identity]));
  const seen = new Set(before.map(item => fingerprint(meaning(item))));
  for (const item of after) {
    if (existing.has(item[identity])) continue;
    const key = fingerprint(meaning(item));
    assert.ok(!seen.has(key), `Duplicate new record: ${item[identity]}`);
    seen.add(key);
    existing.add(item[identity]);
  }
  assert.equal(new Set(after.map(item => item[identity])).size, after.length, `Duplicate ${identity}`);
}

const assertPrefix = (before, after) => assert.deepEqual(after.slice(0, before.length), before, "Historical records must be an unchanged prefix");
const scopedRows = (before, after, key, scope) => assert.deepEqual(
  after.filter(row => !scope.has(row[key])), before.filter(row => !scope.has(row[key])), "Records outside the selected project scope changed");

function checkData(base, candidate, scope) {
  const { projects: oldProjects, evidence: oldEvidence, chinese: oldChinese } = base;
  const { projects, evidence, chinese } = candidate;
  assert.deepEqual(without(projects, "projects", "sources", "timelineEvents", "projectCompanyRelationships"), without(oldProjects, "projects", "sources", "timelineEvents", "projectCompanyRelationships"));
  assert.deepEqual(without(evidence, "projects"), without(oldEvidence, "projects"));
  assert.deepEqual(projects.projects.map(({ id, slug }) => [id, slug]), oldProjects.projects.map(({ id, slug }) => [id, slug]), "Canonical project identities changed");
  assert.deepEqual(evidence.projects.map(row => row.projectId), oldEvidence.projects.map(row => row.projectId), "Evidence inventory changed");
  scopedRows(oldProjects.projects, projects.projects, "id", scope);
  scopedRows(oldEvidence.projects, evidence.projects, "projectId", scope);
  const content = [...projects.projects.filter(row => scope.has(row.id))];
  for (const list of ["timelineEvents", "projectCompanyRelationships"]) {
    scopedRows(oldProjects[list], projects[list], "projectId", scope);
    const currentRows = picked(projects[list], "id");
    for (const former of oldProjects[list]) assert.equal(currentRows.get(former.id)?.projectId, former.projectId, `Existing history removed or reparented: ${former.id}`);
    uniqueNew(oldProjects[list], projects[list], "id", list === "timelineEvents"
      ? (row) => [row.projectId, row.date, row.eventType, row.title]
      : (row) => [row.projectId, row.industryCompanyId ?? row.companyName, row.role, row.startDate, row.status, row.roleDetail]);
    content.push(...projects[list].filter(row => scope.has(row.projectId)));
  }
  const previous = picked(oldEvidence.projects, "projectId");
  for (const row of evidence.projects.filter(item => scope.has(item.projectId))) {
    const before = previous.get(row.projectId);
    assertPrefix(before.reviews, row.reviews);
    assertPrefix(before.changes, row.changes);
    uniqueNew(before.reviews, row.reviews, "id", review => without(review, "id", "date"));
    uniqueNew(before.changes, row.changes, "id", change => without(change, "id", "date", "reviewId"));
    content.push(row);
  }
  assertPrefix(oldProjects.sources, projects.sources);
  uniqueNew(oldProjects.sources, projects.sources, "sourceId", source => {
    const url = new URL(source.url);
    return url.href;
  });
  const values = new Set();
  function collect(value) {
    if (typeof value === "string") values.add(value);
    else if (value && typeof value === "object") Object.values(value).forEach(collect);
  }
  content.forEach(collect);
  for (const source of projects.sources.slice(oldProjects.sources.length)) {
    assert.ok(values.has(source.sourceId), `New source outside selected scope: ${source.sourceId}`);
    collect(source);
  }
  for (const [key, value] of Object.entries(oldChinese)) assert.equal(chinese[key], value, `Existing shared translation changed: ${key}`);
  for (const key of Object.keys(chinese)) assert.ok(Object.hasOwn(oldChinese, key) || values.has(key), `Translation outside selected scope: ${key}`);
}

function readData(get) {
  return { projects: get(PROJECTS), evidence: get(EVIDENCE), chinese: get(CHINESE) };
}

function changes(root, base, commit) {
  const tracked = commit ? gitOutput(root, "diff", "--name-only", "-z", "--no-renames", base, commit)
    : gitOutput(root, "diff", "--name-only", "-z", "--no-renames", base);
  const staged = commit ? "" : gitOutput(root, "diff", "--cached", "--name-only", "-z", "--no-renames", base);
  const extras = commit ? "" : gitOutput(root, "ls-files", "-z", "--others", "--exclude-standard");
  return [...new Set([tracked, staged, extras].flatMap(list => list.split("\0")).filter(Boolean))].sort(ordered);
}

function checkScope(root, run, commit) {
  const files = changes(root, run.base, commit);
  for (const file of files) assert.ok(editable.includes(file) || file === run.report, `File outside selected scope: ${file}`);
  const current = (file) => commit ? gitOutput(root, "show", `${commit}:${file}`) : fs.readFileSync(path.join(root, file), "utf8");
  checkData(readData(file => JSON.parse(git(root, "show", `${run.base}:${file}`))),
    readData(file => JSON.parse(current(file))), new Set(run.projects));
  return { files, digest: hash(JSON.stringify(files.map(file => [file, current(file).replace(/\r\n/g, "\n")]))) };
}

function checkResume(run, head, root, scope) {
  assert.ok(run && !terminal.has(run.publication), "No active checkpoint");
  assert.equal(head, run.commit ?? run.base, "Stale checkpoint: checkout commit differs");
  assert.equal(root, run.root, "Resume this batch in its original worktree");
  assert.ok(run.projects.every(project => scope.has(project)), "Stale checkpoint: selected project missing");
}

function assertPublishable(run, candidate) {
  assert.ok(candidate.files.length, "No changes to publish");
  assert.equal(run.validation.state, "passed", "Successful validation required");
  assert.equal(run.validation.digest, candidate.digest, "Validated content changed; rerun validation");
}

function stateStore(root) {
  const dir = path.join(git(root, "rev-parse", "--path-format=absolute", "--git-common-dir"), "project-status-review");
  const file = path.join(dir, "state.json");
  function load() {
    if (!fs.existsSync(file)) return { version: 1, attempts: {}, run: null };
    const state = read(file);
    assert.equal(state.version, 1, "Unsupported checkpoint version");
    return state;
  }
  function update(action) {
    fs.mkdirSync(dir, { recursive: true });
    const lock = path.join(dir, "lock");
    const handle = fs.openSync(lock, "wx");
    const temporary = `${file}.${process.pid}.tmp`;
    try {
      fs.writeFileSync(handle, JSON.stringify({ pid: process.pid, createdAt: new Date().toISOString() }));
      const state = load();
      const result = action(state);
      fs.writeFileSync(temporary, JSON.stringify(state, null, 2) + "\n", { flag: "wx" });
      fs.renameSync(temporary, file);
      return result;
    } finally {
      fs.closeSync(handle);
      fs.rmSync(temporary, { force: true });
      fs.unlinkSync(lock);
    }
  }
  return { file, load, update };
}

function validate(root) {
  const web = path.join(root, "web");
  const npm = process.platform === "win32" ? ["cmd.exe", "/d", "/c", "npm.cmd"] : ["npm"];
  const run = (cwd, command, ...args) => {
    const [executable, ...prefix] = command;
    execFileSync(executable, [...prefix, ...args], { cwd, stdio: "inherit" });
  };
  run(root, ["python"], "-m", "pytest", "pipeline/tests", "-p", "no:cacheprovider");
  for (const task of ["validate:data", "test:data", "lint"]) run(web, npm, "run", task);
  const nextTypes = path.join(web, "next-env.d.ts");
  const originalTypes = fs.readFileSync(nextTypes, "utf8");
  try {
    run(web, npm, "run", "build");
  } finally {
    const generatedTypes = fs.readFileSync(nextTypes, "utf8");
    const baseTypes = generatedTypes.replace(/^import "\.\/\.next\/types\/root-params\.d\.ts";\r?\n/m, "");
    // Next 16 adds this reference when compiling. Clear only that known generated delta.
    if (generatedTypes !== originalTypes && baseTypes.replace(/\r\n/g, "\n") === originalTypes.replace(/\r\n/g, "\n")) {
      fs.writeFileSync(nextTypes, originalTypes);
    }
  }
  run(web, npm, "run", "test:smoke", "--", "tests/browser/smoke.spec.ts", "tests/browser/chinese-content.spec.ts");
  run(root, ["git"], "diff", "--check", "HEAD");
}

const repository = "yangzhouore/fowt-digest";
const githubUrl = `https://github.com/${repository}`;

async function github(endpoint, body) {
  const token = process.env.GH_TOKEN || process.env.GITHUB_TOKEN;
  if (body) assert.ok(token, "Use a GitHub token or create the PR via the connector and use record-pr");
  const response = await fetch(`https://api.github.com/repos/${repository}/${endpoint}`, {
    method: body ? "POST" : "GET",
    headers: {
      ...(token && { Authorization: `Bearer ${token}` }),
      "Content-Type": "application/json",
    },
    body: body && JSON.stringify(body),
    redirect: "error",
    signal: AbortSignal.timeout(30000),
  });
  assert.ok(response.ok, `GitHub ${endpoint} returned ${response.status}`);
  return response.json();
}

// One v1.0 exception. The pinned receipt binds the approved test-only child,
// evidence digest, CI run, project run and successful combined local checks.
function legacyCandidate(root, run, number, directory) {
  assert.equal(number, 87);
  assert.equal(run.id, "2026-12-21-51f93d93");
  assert.deepEqual(run.projects, ["haiyou-guanlan"]);
  assert.equal(run.validation.state, "failed");
  assert.equal(run.publication, "pending");
  assert.ok(!run.commit && !run.pr);
  const bytes = fs.readFileSync(path.join(directory, run.id + "-pr87-validation.json"));
  const receiptHash = hash(bytes);
  assert.equal(receiptHash, "d5fc524c8c064a297835a3ac09a74a160429e6ec33d3972aef2a3468b73b7172",
    "Unrecognized separate validation receipt");
  const receipt = JSON.parse(bytes);
  assert.equal(receipt.base, run.base);
  assert.equal(receipt.run, run.id);
  assert.equal(receipt.pullRequest, `${githubUrl}/pull/${number}`);
  assert.equal(git(root, "rev-parse", "HEAD"), run.base);
  assert.equal(checkScope(root, run).digest, receipt.digest);
  assert.equal(git(root, "show", "-s", "--format=%P", receipt.validatedHead), receipt.evidenceCommit);
  assert.deepEqual(changes(root, receipt.evidenceCommit, receipt.validatedHead), ["web/tests/browser/smoke.spec.ts"]);
  return { evidence: receipt.evidenceCommit, head: receipt.validatedHead, digest: receipt.digest,
    receiptHash, extra: [receipt.separateScope] };
}

function prCandidate(root, run, number, directory) {
  assert.equal(run.pending.length, 0, "Unfinished evidence checks");
  const legacy = !run.commit;
  const candidate = legacy ? legacyCandidate(root, run, number, directory)
    : { evidence: run.commit, head: run.commit, digest: run.validation.digest, extra: [] };
  assert.equal(git(root, "show", "-s", "--format=%P", candidate.evidence), run.base, "Unexpected evidence parent");
  const scope = checkScope(root, run, candidate.evidence);
  if (!legacy) {
    assert.equal(run.publication, run.pr ? "pr-pending" : "committed");
    assert.equal(git(root, "rev-parse", "HEAD"), run.commit);
    assert.deepEqual(changes(root, run.commit), [], "Review checkout changed");
    assertPublishable(run, scope);
  }
  assert.equal(scope.digest, candidate.digest, "Evidence digest mismatch");
  return { ...candidate, base: run.base, projects: run.projects, files: scope.files,
    tree: git(root, "rev-parse", candidate.head + "^{tree}") };
}

function verifyPR(root, candidate, number, pr, merged) {
  assert.equal(pr.number, number);
  assert.equal(pr.html_url, `${githubUrl}/pull/${number}`);
  assert.equal(pr.base.repo.full_name, repository);
  assert.equal(pr.head.repo.full_name, repository);
  assert.equal(pr.base.ref, "main");
  assert.equal(pr.base.sha, candidate.base);
  assert.equal(pr.head.sha, candidate.head);
  assert.equal(pr.merged, merged, merged ? "No verified merge yet" : "Expected an open PR");
  assert.equal(pr.state, merged ? "closed" : "open");
  const record = { ...candidate, number, url: pr.html_url, branch: pr.head.ref };
  if (!merged) return record;

  const merge = pr.merge_commit_sha;
  assert.match(merge, /^[a-f0-9]{40}$/);
  assert.equal(git(root, "show", "-s", "--format=%P", merge), `${candidate.base} ${candidate.head}`,
    "Require a two-parent merge of the reviewed base and head");
  assert.equal(git(root, "rev-parse", merge + "^{tree}"), candidate.tree, "Merge changed validated content");
  const tip = git(root, "rev-parse", "origin/main");
  assert.equal(git(root, "merge-base", merge, tip), merge, "Merge is absent from origin/main");
  assert.equal(git(root, "diff", "--name-only", merge, tip, "--", ...candidate.files, ...candidate.extra),
    "", "Reviewed paths changed after merge; inspect before publication");
  return { ...record, merge, verifiedTip: tip };
}

async function publication(root, store, command, values, request = github) {
  const { run } = store.load();
  assert.ok(run && run.root === root, "Use the original review worktree");
  const reconcile = command === "reconcile-merge";
  const create = command === "create-pr";
  let number = Number(values.pr);
  if (!create) assert.ok(Number.isSafeInteger(number) && number > 0, "Supply --pr NUMBER");
  if (run.publication === "published") {
    assert.ok(reconcile && run.pr?.number === number && run.pr.merge, "Different or direct publication");
    return run.pr;
  }
  if (reconcile && run.commit) assert.equal(run.pr?.number, number, "Missing or different recorded PR");
  if (!reconcile) assert.ok(run.commit && !run.pr, "Require a validated commit without a pending PR");
  const candidate = prCandidate(root, run, number, path.dirname(store.file));
  if (!reconcile) {
    assert.equal(git(root, "rev-parse", "origin/main"), run.base, "Reviewed base moved");
    assert.ok(!candidate.extra.length);
  }
  const branch = git(root, "branch", "--show-current");
  if (create) {
    assert.ok(branch && branch !== "main" && values.title?.trim() && !values.pr, "Supply --title on the review branch");
    assert.equal(git(root, "ls-remote", "origin", "refs/heads/" + branch).split("\t")[0], candidate.head);
    const opened = await request("pulls", { title: values.title, base: "main", head: branch,
      body: `Project review ${run.id} for ${run.projects.join(", ")}. Validated commit ${candidate.head}. Manual merge only.` });
    number = opened.number;
    assert.ok(Number.isSafeInteger(number) && number > 0);
  }
  const pr = await request("pulls/" + number);
  if (!reconcile) assert.equal(pr.head.ref, branch, "Unexpected PR branch");
  if (candidate.receiptHash) {
    const ci = await request("actions/runs/50812599031");
    assert.equal(ci.head_sha, candidate.head);
    assert.equal(ci.event, "pull_request");
    assert.equal(ci.conclusion, "success");
  }
  return store.update(state => {
    assert.deepEqual(state.run, run, "Checkpoint changed while checking GitHub");
    assert.deepEqual(prCandidate(root, run, number, path.dirname(store.file)), candidate);
    const record = verifyPR(root, candidate, number, pr, reconcile);
    if (run.pr) assert.deepEqual(without(record, "merge", "verifiedTip"), run.pr, "PR identity changed");
    state.run.pr = record;
    state.run.publication = reconcile ? "published" : "pr-pending";
    return record;
  });
}

async function main() {
  const flags = Object.fromEntries(["today", "max", "gap", "source", "result", "reference", "commit", "pr", "title"].map(key => [key, { type: "string" }]));
  for (const key of ["project", "trigger"]) flags[key] = { type: "string", multiple: true };
  for (const key of ["full", "done", "inventory", "next"]) flags[key] = { type: "boolean" };
  const { positionals, values } = parseArgs({ options: flags, allowPositionals: true });
  const [command = "plan"] = positionals;
  assert.equal(positionals.length <= 1, true, "Choose one command");
  const today = values.today ?? new Date().toISOString().slice(0, 10);
  assert.match(today, /^\d{4}-\d{2}-\d{2}$/);
  assert.equal(addDays(today, 0), today, "Invalid UTC date");
  const batchSize = Number(values.max ?? policy.maxProjects);
  assert.ok(Number.isInteger(batchSize) && batchSize >= 1, "--max requires a positive integer");
  const root = git(process.cwd(), "rev-parse", "--show-toplevel");
  const store = stateStore(root);
  const { projects, evidence } = readData(file => read(path.join(root, file)));
  const head = git(root, "rev-parse", "HEAD");
  const plan = (state, backlog) => portfolio(projects, evidence, state, today, {
    targets: values.project, full: values.full || Boolean(backlog), batchSize, triggers: values.trigger, backlog,
  });
  const scopes = new Set(projects.projects.map(project => project.id));
  const output = (data) => console.log(JSON.stringify(data, null, 2));
  if (["create-pr", "record-pr", "reconcile-merge"].includes(command)) {
    assert.ok([githubUrl, githubUrl + ".git", "git@github.com:" + repository + ".git"].includes(git(root, "remote", "get-url", "origin")));
    git(root, "fetch", "origin", "main");
    assert.equal(git(root, "rev-parse", "FETCH_HEAD"), git(root, "rev-parse", "origin/main"));
    output(await publication(root, store, command, values));
    return;
  }
  if (command === "plan") {
    const result = plan(store.load());
    output(values.inventory ? result : without(result, "inventory"));
    return;
  }
  if (command === "resume" || command === "publish-check") {
    const { run } = store.load();
    checkResume(run, head, root, scopes);
    const candidate = checkScope(root, run, run.commit);
    if (command === "publish-check") {
      assert.ok(!run.pr, "PR pending; use reconcile-merge");
      assertPublishable(run, candidate);
      assert.equal(git(root, "rev-parse", "origin/main"), run.base, "origin/main moved; do not publish stale work");
      if (run.commit) assert.equal(changes(root, head).length, 0, "Worktree is dirty after commit");
      else assert.equal(git(root, "diff", "--cached", "--name-only"), "", "Unstage files before the publication check");
    }
    output({ checkpoint: store.file, run, candidate });
    return;
  }
  if (command === "validate") {
    const started = store.update(({ run }) => {
      checkResume(run, head, root, scopes);
      assert.ok(!run.commit && run.pending.length === 0, "Complete selected checks before validation");
      assert.ok(run.validation.state !== "running", "Validation already running; use recovery instructions if interrupted");
      run.validation = { state: "running" };
      return run;
    });
    let result = { state: "failed" };
    try {
      const before = checkScope(root, started);
      validate(root);
      assert.equal(git(root, "rev-parse", "HEAD"), head, "Checkout moved during validation");
      const after = checkScope(root, started);
      assert.equal(after.digest, before.digest, "Changes during validation invalidated the result");
      result = { state: "passed", digest: after.digest, date: today };
    } finally {
      output(store.update(({ run }) => {
        assert.equal(run.id, started.id);
        assert.equal(run.validation.state, "running");
        run.validation = result;
        return result;
      }));
    }
    return;
  }
  output(store.update(state => {
    const run = state.run;
    if (command === "start") {
      assert.ok(!run || terminal.has(run.publication), "An active batch already exists; resume it");
      assert.equal(changes(root, head).length, 0, "Start in a clean isolated checkout");
      assert.equal(git(root, "rev-parse", "origin/main"), head, "Start from freshly fetched origin/main");
      assert.ok(values.next || !run?.remaining.length, "A full-review backlog exists; continue with start --next");
      assert.ok(!values.next || run?.remaining.length, "No remaining projects from a full review");
      assert.ok(!values.full || !values.project?.length, "Use --full or --project, not both");
      const selection = plan(state, values.next ? run.remaining : undefined);
      if (!selection.selected.length) return { message: "No eligible projects" };
      const id = `${today}-${randomUUID().slice(0, 8)}`;
      state.run = {
        id, base: head, root, report: `docs/PROJECTS_STATUS_REVIEW_${id}.md`,
        projects: selection.selected.map(item => item.projectId),
        tasks: selection.selected.flatMap(item => item.gaps),
        pending: selection.selected.flatMap(item => item.gaps.map(gap => gap.gapId)),
        completed: [], evidenceChecks: [], validation: { state: "pending" }, publication: "pending",
        remaining: values.full || values.next ? selection.remaining : [],
      };
      return state.run;
    }
    if (command === "committed") {
      assert.ok(run && run.root === root && !run.commit && run.publication === "pending", "No pending publication in this worktree");
      assert.equal(git(root, "rev-list", "--parents", "-n", "1", head), `${head} ${run.base}`, "Expected one commit atop the validated base");
      assert.equal(changes(root, head).length, 0, "Commit left outstanding changes");
      assertPublishable(run, checkScope(root, run, head));
      run.commit = head;
      run.publication = "committed";
      return run;
    }
    if (command === "published" && run?.publication === "published") {
      assert.ok(!run.pr, "Use reconcile-merge for PR publication");
      assert.equal(values.commit, run.commit);
      return run;
    }
    checkResume(run, head, root, scopes);
    if (command === "published") {
      assert.equal(run.publication, "committed");
      assert.equal(values.commit, run.commit, "Pass the verified remote main SHA");
      assert.equal(git(root, "rev-parse", "origin/main"), run.commit, "Fetch and verify remote main first");
      run.publication = "published";
      return run;
    }
    assert.ok(!run.commit, "Review changes already committed");
    checkScope(root, run);
    if (command === "reset-validation") {
      assert.equal(run.validation.state, "running", "No interrupted validation");
      run.validation = { state: "pending" };
      return run;
    }
    assert.ok(run.validation.state !== "running", "Wait for validation to finish");
    if (command === "no-change") {
      assert.equal(run.pending.length, 0, "Complete or defer every selected task first");
      assert.equal(changes(root, head).length, 0, "A no-change run must leave the worktree clean");
      run.publication = "no-change";
      return run;
    }
    if (command === "record") {
      assert.ok(run.pending.includes(values.gap) || run.completed.includes(values.gap), "Gap is outside the batch");
      assert.ok(values.source?.trim() && values.reference?.trim(), "Supply a public source/register and a concrete evidence pointer or limitation");
      assert.ok(["no-change", "material", "unavailable", "resolved", "deferred"].includes(values.result), "Unknown check result");
      const entry = { date: today, source: values.source, result: values.result, reference: values.reference };
      if (values.result !== "deferred") {
        state.attempts[values.gap] = recordAttempt(state.attempts[values.gap] ?? [], entry);
      }
      if (run.completed.includes(values.gap)) {
        assert.ok(run.evidenceChecks.some(existing => fingerprint(existing) === fingerprint({ gapId: values.gap, ...entry })), "Gap already closed in this batch");
        return run;
      }
      run.evidenceChecks = recordAttempt(run.evidenceChecks.filter(item => item.gapId === values.gap), { gapId: values.gap, ...entry })
        .concat(run.evidenceChecks.filter(item => item.gapId !== values.gap));
      if (values.done) {
        run.pending = run.pending.filter(gap => gap !== values.gap);
        run.completed.push(values.gap);
      }
      run.validation = { state: "pending" };
      return run;
    }
    throw new Error(`Unknown command: ${command}`);
  }));
}

if (require.main === module) {
  main().catch(error => { console.error(error.message); process.exitCode = 1; });
}

module.exports = { portfolio, recordAttempt, checkData, checkResume, checkScope, assertPublishable, stateStore, publication };
