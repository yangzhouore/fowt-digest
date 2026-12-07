export const internationalStyles = `
.industry-international { max-width:1180px; margin:0 auto; color:var(--ink); }
.industry-international * { min-width:0; }
.industry-international .country-nav { display:flex; flex-wrap:wrap; gap:12px 24px; padding:22px 24px; border-bottom:1px solid var(--border); font-size:var(--text-ui); line-height:var(--leading-ui); }
.industry-international .country-nav a[aria-current=page] { color:var(--accent); font-weight:700; text-decoration-thickness:2px; text-underline-offset:6px; }
.industry-international .country-cards { display:grid; grid-template-columns:minmax(0,1fr); gap:var(--space-4); margin:var(--space-6) 0; }
.industry-international .country-card { display:grid; grid-template-columns:minmax(0,1fr) clamp(96px,25%,180px); column-gap:var(--space-4); border:var(--border-width) solid var(--border); padding:var(--space-5); background:var(--surface); border-radius:var(--radius-panel); }
.industry-international .country-card:has(> a[href]:is(:hover,:focus-visible,:active)) { border-color:transparent; background:linear-gradient(var(--surface),var(--surface)) padding-box,var(--interactive-surface-border) border-box; }
.industry-international .country-card h3 { font-size:var(--text-card-title); margin:var(--space-2) 0 var(--space-3); font-weight:600; line-height:var(--leading-card); }
.industry-international .country-card p:not(.uk-eyebrow) { font-size:var(--text-body); line-height:var(--leading-reading); }
.industry-international .country-card > a { grid-column:1; align-self:start; justify-self:start; font-size:var(--text-ui); line-height:var(--leading-ui); }
.industry-international .country-card .country-card-boundary { padding-top:15px; border-top:1px solid var(--border); color:var(--muted); font-size:var(--text-ui); line-height:var(--leading-ui); }
.industry-international .country-review { color:var(--muted); font-size:var(--text-caption); line-height:var(--leading-caption); }
.industry-international .country-links { display:flex; gap:12px 24px; flex-wrap:wrap; }
.industry-international .country-schematic { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:16px; margin:26px 0; }
.industry-international .country-schematic > div { border:1px solid var(--border); padding:20px; line-height:1.7; }
.industry-international .country-schematic strong { display:block; color:var(--accent); }
.industry-international .country-flow { padding:24px; background:var(--paper); border-left:3px solid var(--accent); line-height:1.9; overflow-wrap:anywhere; }
.industry-international .country-customer { font-size:var(--text-ui); line-height:var(--leading-ui); }
.country-landing { min-inline-size:0; inline-size:100%; }
.country-landing .uk-chapter { padding-inline:0; }
.industry-international .country-review { display:block; margin-block-start:var(--space-1); }
.industry-international .country-comparison-group + .country-comparison-group { margin-block-start:var(--space-5); }
.industry-international .country-comparison-group > h2 { margin:0; font-size:var(--text-section-title); font-weight:600; letter-spacing:normal; line-height:var(--leading-section); }
.industry-international .country-rows { display:grid; gap:var(--space-3); list-style:none; margin:var(--space-3) 0 0; padding:0; }
.industry-international .country-row { display:grid; gap:var(--space-3); padding:var(--space-4); background:var(--surface); border:var(--border-width) solid var(--border); border-radius:var(--radius-panel); }
.industry-international .country-row h3 { margin:0; font-size:var(--text-card-title); line-height:var(--leading-card); }
.industry-international .country-row dl { display:grid; grid-template-columns:minmax(0,1fr); gap:var(--space-3); margin:0; }
.industry-international .country-name { display:flex; flex-wrap:wrap; align-items:center; gap:var(--space-2); }
.industry-international .country-name img { flex:none; object-fit:contain; }
.industry-international .country-row dl > div + div { border-block-start:var(--border-width) solid var(--border); padding-block-start:var(--space-3); }
.industry-international .country-row dt { font-weight:650; }
.industry-international .country-row dd { margin:var(--space-1) 0 0; }
.industry-international .country-locator { grid-column:2; grid-row:1; inline-size:100%; display:block; border:var(--border-width) solid var(--border); border-radius:var(--radius-control); background:var(--canvas); }
.industry-international .country-card .country-locator { grid-row:1 / span 2; }
.industry-international .country-guiding-question { color:var(--ink); font-weight:650; margin:0 0 var(--space-2); }
.industry-international .country-essential { max-width:76ch; }
.industry-international .country-question-index { margin:var(--space-3) var(--space-5); }
.industry-international .country-key-points { padding-inline-start:var(--space-5); }
.industry-international .country-cross-links { display:flex; flex-wrap:wrap; gap:var(--space-2) var(--space-4); padding-inline-start:0; list-style:none; font-size:var(--text-ui); }
.industry-international .country-overview-list { display:grid; gap:var(--space-4); margin:0; padding:0; list-style:none; }
.industry-international .country-overview-card { display:grid; gap:var(--space-2); padding:var(--space-4); color:var(--ink); text-decoration:none; border:var(--border-width) solid var(--border); border-radius:var(--radius-panel); background:var(--surface); }
.industry-international a.country-overview-card:is(:hover,:focus-visible,:active) { border-color:transparent; background:linear-gradient(var(--surface),var(--surface)) padding-box,var(--interactive-surface-border) border-box; }
.industry-international .country-overview-card :is(figure,h3,p) { margin:0; }
.industry-international .country-overview-card h3 { font-size:var(--text-card-title); line-height:var(--leading-card); }
.industry-international .country-overview-card figcaption { margin-top:var(--space-2); }
.industry-international .country-evidence-group + .country-evidence-group { margin-block-start:var(--space-5); }
.industry-international .country-evidence-card { overflow-wrap:anywhere; }
.industry-international .country-evidence-title { color:var(--accent); text-decoration:underline; font-weight:600; }
.industry-international .country-reader-nav a { display:inline-flex; align-items:center; min-block-size:var(--control-height); }
.industry-international .country-collage { max-inline-size:640px; margin-block-end:var(--space-6); }
.country-landing #country-guides .country-cards { margin:0; }
.industry-international :is(.uk-topic,.uk-chain,.uk-organisation-card,[id$="-topic-01"]) { scroll-margin-block-start:var(--space-5); }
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
