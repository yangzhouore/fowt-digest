/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");
const { portfolio, recordAttempt, checkData, checkResume, checkScope, assertPublishable, stateStore } = require("./project-status-review");
const projects = require("../data/projects/projects.json");
const evidence = require("../data/projects/public-evidence.json");
const chinese = require("../app/i18n/content-zh.json");
const baseline = { projects, evidence, chinese };
const state = { attempts: {} };
const today = "2026-12-21";
const firstBatch = ["ayre-offshore-wind", "buchan-offshore-wind", "marramwind", "bellrock-offshore-wind"];
const gapId = `${firstBatch[0]}/array`;
const attempt = (date, result, source = "public-register") => ({ date, result, source, reference: "Case record" });
const getGap = (plan) => plan.inventory.find(project => project.projectId === firstBatch[0]).gaps[0];
const planAt = (date, options, attempts = {}) => portfolio(projects, evidence, { attempts }, date, options);

test("the queue derives inventory and review outcomes from canonical records", () => {
  const plan = planAt(today);
  assert.equal(plan.scannedProjects, projects.projects.length);
  assert.equal(plan.outcomes.completed + plan.outcomes.partial, evidence.projects.length);
  assert.ok(plan.inventory.every(project => project.gaps.length));
  const added = { ...projects, projects: [...projects.projects,
    { ...projects.projects[0], id: "new-project", slug: "new-project" }] };
  assert.equal(portfolio(added, evidence, state, today).scannedProjects, plan.scannedProjects + 1);
});

test("initial priorities are deterministic and split array and transmission cases", () => {
  const plan = planAt(today);
  assert.deepEqual(plan.selected.map(project => project.projectId), firstBatch);
  for (const project of plan.selected) {
    assert.deepEqual(project.gaps.map(gap => gap.gapId), ["array", "transmission"].map(key => `${project.projectId}/${key}`));
    assert.ok(project.gaps.every(gap => gap.authority.includes("Scottish Marine Directorate")));
  }
  assert.deepEqual(portfolio({ ...projects, projects: [...projects.projects].reverse() }, evidence, state, today).selected, plan.selected);
});

test("Completed projects become due for refresh and keep their completion date", () => {
  const early = planAt(today, { batchSize: 100 });
  assert.ok(!early.selected.some(project => project.projectId === "hywind-scotland"));
  const later = planAt("2027-06-08", { batchSize: 100 });
  assert.equal(later.selected.find(project => project.projectId === "hywind-scotland").lastCompletedOn, "2026-12-09");
});

test("batch limits and full-review continuation retain unselected projects", () => {
  const full = planAt(today, { full: true, batchSize: 2 });
  assert.equal(full.selected.length, 2);
  assert.equal(full.remaining.length + 2, projects.projects.length);
  assert.ok(planAt(today, { full: true, backlog: full.remaining }).selected.every(project => full.remaining.includes(project.projectId)));
});

test("source retries use 7, 30 and 90 days and a named trigger can override", () => {
  const history = [attempt(today, "unavailable"), attempt("2026-12-28", "unavailable"), attempt("2027-01-27", "unavailable")];
  for (const [index, next] of ["2026-12-28", "2027-01-27", "2027-04-27"].entries()) {
    const plan = planAt(history[index].date, {}, { [gapId]: history.slice(0, index + 1) });
    assert.equal(getGap(plan).nextDueOn, next);
    assert.equal(getGap(plan).lastSuccessOn, null);
  }
  const triggered = planAt("2027-01-28", { triggers: [gapId] }, { [gapId]: history });
  assert.equal(triggered.selected[0].gaps[0].gapId, gapId);
  assert.equal(triggered.selected[0].gaps[0].triggered, true);
});

test("no-change moves the local due date without creating review history", () => {
  const plan = planAt(today, {}, { [gapId]: [attempt(today, "no-change")] });
  const gap = getGap(plan);
  assert.equal(gap.nextDueOn, "2027-01-20");
  assert.equal(gap.lastSuccessOn, today);
  assert.equal(plan.inventory.find(project => project.projectId === firstBatch[0]).latestReviewOn, "2026-12-09");
});

test("retrying the same attempt is idempotent and duplicate reviews are rejected", () => {
  const entry = attempt(today, "no-change");
  assert.equal(recordAttempt([entry], { ...entry }).length, 1);
  const candidate = structuredClone(baseline);
  const review = candidate.evidence.projects[0].reviews[0];
  candidate.evidence.projects[0].reviews.push({ ...review, id: "a-different-id" });
  assert.throws(() => checkData(baseline, candidate, new Set(["hywind-scotland"])), /Duplicate new record/);
});

test("existing reviews and change-ledger entries cannot be edited or removed", () => {
  const candidate = structuredClone(baseline);
  const scope = new Set(["hywind-scotland"]);
  checkData(baseline, candidate, scope);
  candidate.evidence.projects[0].reviews[0].summary = "Overwritten";
  assert.throws(() => checkData(baseline, candidate, scope), /Historical records/);
  candidate.evidence.projects[0].reviews = evidence.projects[0].reviews;
  candidate.evidence.projects[0].changes.pop();
  assert.throws(() => checkData(baseline, candidate, scope), /Historical records/);
});

test("reopened checkpoint preserves interrupted work and is shared by linked worktrees", t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "project-status-review-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const git = (...args) => execFileSync("git", args, { cwd: root, stdio: "pipe" });
  git("init");
  git("-c", "user.name=Test", "-c", "user.email=test@example.invalid", "commit", "--allow-empty", "-m", "Fixture");
  git("worktree", "add", "--detach", "linked");
  const run = { root, base: "base", projects: firstBatch, pending: [gapId], publication: "pending" };
  stateStore(root).update(checkpoint => { checkpoint.run = run; });
  const recovered = stateStore(path.join(root, "linked")).load().run;
  assert.deepEqual(recovered, run);
  checkResume(recovered, "base", root, new Set(firstBatch));
});

test("stale commits, incompatible worktrees and missing projects block resume", () => {
  const run = { root: "audit", base: "base", projects: firstBatch, publication: "pending" };
  assert.throws(() => checkResume(run, "different", "audit", new Set(firstBatch)), /Stale checkpoint/);
  assert.throws(() => checkResume(run, "base", "other", new Set(firstBatch)), /original worktree/);
  assert.throws(() => checkResume(run, "base", "audit", new Set()), /selected project missing/);
});

test("scope checks reject a project outside the batch and unrelated files", t => {
  const candidate = structuredClone(baseline);
  candidate.projects.projects[0].name = "Out of scope";
  assert.throws(() => checkData(baseline, candidate, new Set(firstBatch)), /outside the selected project scope/);
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "project-review-scope-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const git = (...args) => execFileSync("git", args, { cwd: root, stdio: "pipe" }).toString().trim();
  git("init");
  git("-c", "user.name=Test", "-c", "user.email=test@example.invalid", "commit", "--allow-empty", "-m", "Fixture");
  fs.writeFileSync(path.join(root, "unrelated.md"), "Unrelated");
  assert.throws(() => checkScope(root, { base: git("rev-parse", "HEAD"), projects: firstBatch }), /File outside selected scope/);
});

test("failed, stale and empty validation candidates cannot be published", () => {
  const candidate = { files: ["projects.json"], digest: "current" };
  assert.throws(() => assertPublishable({ validation: { state: "failed" } }, candidate), /Successful validation required/);
  assert.throws(() => assertPublishable({ validation: { state: "passed", digest: "old" } }, candidate), /content changed/);
  const run = { validation: { state: "passed", digest: "current" } };
  assert.throws(() => assertPublishable(run, { ...candidate, files: [] }), /No changes/);
  assertPublishable(run, candidate);
});

test("an explicit four-project dry-run leaves project data and checkpoint unchanged", () => {
  const root = path.resolve(__dirname, "../..");
  const files = [require.resolve("../data/projects/projects.json"), require.resolve("../data/projects/public-evidence.json"), stateStore(root).file];
  const snapshot = () => files.map(file => fs.existsSync(file) ? fs.readFileSync(file) : null);
  const before = snapshot();
  const output = execFileSync(process.execPath, [path.join(__dirname, "project-status-review.js"), "plan", "--today", today,
    ...firstBatch.flatMap(project => ["--project", project])], { cwd: root, encoding: "utf8" });
  assert.deepEqual(JSON.parse(output).selected.map(project => project.projectId), firstBatch);
  assert.deepEqual(snapshot(), before);
});
