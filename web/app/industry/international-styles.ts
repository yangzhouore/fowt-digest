export const internationalStyles = `
.industry-international { max-width:1180px; margin:0 auto; color:var(--ink); }
.industry-international * { min-width:0; }
.industry-international .country-nav { display:flex; flex-wrap:wrap; gap:12px 24px; padding:22px 24px; border-bottom:1px solid var(--border); font-size:var(--text-ui); line-height:var(--leading-ui); }
.industry-international .country-nav a[aria-current=page] { color:var(--accent); font-weight:700; text-decoration-thickness:2px; text-underline-offset:6px; }
.industry-international .country-cards { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:var(--space-5); margin:var(--space-6) 0; }
.industry-international .country-card { display:flex; flex-direction:column; border:var(--border-width) solid var(--border); padding:var(--space-5); background:var(--surface); border-radius:var(--radius-panel); }
.industry-international .country-card:has(> a[href]:is(:hover,:focus-visible,:active)) { border-color:transparent; background:linear-gradient(var(--surface),var(--surface)) padding-box,var(--interactive-surface-border) border-box; }
.industry-international .country-card h2 { font-size:var(--text-card-title); margin:var(--space-2) 0 var(--space-3); font-weight:600; line-height:var(--leading-card); }
.industry-international .country-card p:not(.uk-eyebrow) { font-size:var(--text-body); line-height:var(--leading-reading); }
.industry-international .country-card > a { margin-top:auto; padding-top:var(--space-4); font-size:var(--text-ui); line-height:var(--leading-ui); }
.industry-international .country-card .country-card-boundary { padding-top:15px; border-top:1px solid var(--border); color:var(--muted); font-size:var(--text-ui); line-height:var(--leading-ui); }
.industry-international .country-review { color:var(--muted); font-size:var(--text-caption); line-height:var(--leading-caption); }
.industry-international .country-links { display:flex; gap:12px 24px; flex-wrap:wrap; }
.industry-international .country-schematic { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:16px; margin:26px 0; }
.industry-international .country-schematic > div { border:1px solid var(--border); padding:20px; line-height:1.7; }
.industry-international .country-schematic strong { display:block; color:var(--accent); }
.industry-international .country-flow { padding:24px; background:var(--paper); border-left:3px solid var(--accent); line-height:1.9; overflow-wrap:anywhere; }
.industry-international .country-customer { font-size:var(--text-ui); line-height:var(--leading-ui); }
.industry-international .country-comparison table { min-width:950px; }
.industry-international .country-comparison th { min-width:100px; }
.industry-international .country-comparison td { width:27%; }
.industry-international .country-source-list { margin:0; padding-left:18px; }
.industry-international .country-source-list li { padding-bottom:12px; overflow-wrap:anywhere; }
.industry-international .country-source-list small { display:block; color:var(--muted); line-height:var(--leading-caption); font-size:var(--text-caption); }
.industry-international .country-source-list .source-scope { margin-top:6px; }
.industry-international .country-org-source { margin-top:16px; border-top:1px solid var(--border); padding-top:12px; }
.industry-international .country-org-source > summary { cursor:pointer; color:var(--accent); font-size:var(--text-ui); line-height:var(--leading-ui); }
.industry-international .country-org-source .country-source-list { margin-top:12px; font-size:var(--text-ui); line-height:var(--leading-ui); }
.industry-international :focus-visible { outline:var(--focus-ring); outline-offset:3px; }
@media(max-width:760px) {
 .industry-international .country-cards,.industry-international .country-schematic { grid-template-columns:1fr; }
 .industry-international .country-card { padding:var(--space-5); border-radius:var(--radius-panel); }
 .industry-international .country-nav { padding:20px 18px; gap:14px 20px; font-size:var(--text-ui); line-height:var(--leading-ui); }
}
`;
