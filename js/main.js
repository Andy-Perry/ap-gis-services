/* ============================================================
   AP GIS Services — Shared JavaScript
   Anderson Perry & Associates, Inc.
   ============================================================ */

/* ── Mobile nav toggle ── */
function initMobileNav() {
  var toggle = document.getElementById('nav-toggle');
  var mobileNav = document.getElementById('mobile-nav');
  if (!toggle || !mobileNav) return;
  toggle.addEventListener('click', function () {
    mobileNav.classList.toggle('open');
    var icon = toggle.querySelector('i');
    if (icon) icon.className = mobileNav.classList.contains('open') ? 'ti ti-x' : 'ti ti-menu-2';
  });
}

/* ── Active nav link ── */
function setActiveNav() {
  var path = window.location.pathname.split('/').pop() || 'index.html';
  // Assessment is a sub-page of resources — highlight Resources nav link
  if (path === 'assessment.html') path = 'resources.html';
  document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(function (a) {
    var href = a.getAttribute('href') || '';
    if (href === path || (path === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
}

/* ── FAQ accordion ── */
function initFAQ() {
  document.querySelectorAll('.faq-q').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var answer = btn.nextElementSibling;
      var isOpen = answer.classList.contains('faq-open');
      document.querySelectorAll('.faq-a.faq-open').forEach(function (a) { a.classList.remove('faq-open'); });
      document.querySelectorAll('.faq-q.faq-open').forEach(function (b) { b.classList.remove('faq-open'); });
      if (!isOpen) { answer.classList.add('faq-open'); btn.classList.add('faq-open'); }
    });
  });
}

/* ── Building block diagram ── */
var blockData = {
  /* Foundation */
  'arcgis-setup': {
    tier: 'Foundation', category: 'Foundation — required first',
    catColor: 'var(--fn-dk)', catBg: 'var(--fn-bg)',
    title: 'ArcGIS Online setup & administration',
    oneliner: 'Your account configured, secured, and managed by AP from day one.',
    depts: ['All departments'],
    deptColors: [{ bg: 'var(--fn-bg)', color: 'var(--fn-dk)' }],
    problem: 'ArcGIS Online is powerful but complex to configure correctly. A misconfigured account wastes money and creates data security risks.',
    steps: [
      'AP creates or inherits your ArcGIS Online organizational account.',
      'User roles, sharing levels, and app licenses are configured per your needs.',
      'AP is added as an administrator — you retain full ownership.',
      'Named staff are onboarded with app access and a short training session.',
      'AP monitors and maintains the account on an ongoing basis under the management agreement.'
    ],
    example: 'Every AP GIS client runs on ArcGIS Online — the same platform used by Oregon DEQ, ODOT, and county governments across the region.',
    exampleCity: 'All AP clients',
    prereqs: ['Direct ESRI account contract', 'One AP administrator license'],
    cta: 'Everything else on this page requires this step first.',
    cutsheet: 'cutsheet-arcgis-setup.html'
  },
  'db-templates': {
    tier: 'Foundation', category: 'Foundation — required first',
    catColor: 'var(--fn-dk)', catBg: 'var(--fn-bg)',
    title: 'Standardized database templates',
    oneliner: 'Pre-built schemas for water, wastewater, stormwater, and irrigation — ready to populate on day one.',
    depts: ['Public Works', 'Engineering'],
    deptColors: [{ bg: 'var(--w-bg)', color: 'var(--w-dk)' }, { bg: 'var(--fn-bg)', color: 'var(--fn-dk)' }],
    problem: 'Building a GIS database from scratch requires expertise most small cities don\'t have — and a poorly structured database creates problems that compound over years.',
    steps: [
      'AP selects the appropriate template(s) based on your utility systems.',
      'Templates are deployed to your ArcGIS Online account.',
      'Fields, domains, and attribute tables are configured for your specific system.',
      'Mobile data collection forms are set up and tested in the field.',
      'Your team or AP technicians begin populating the database.'
    ],
    example: 'AP\'s water system template includes pre-built attribute tables for pipes, valves, hydrants, meters, and service connections — with built-in data validation to prevent entry errors.',
    exampleCity: 'All AP clients',
    prereqs: ['ArcGIS Online setup'],
    cta: 'Required before any field data collection begins.',
    cutsheet: 'cutsheet-db-templates.html'
  },
  'asset-inventory': {
    tier: 'Foundation', category: 'Foundation — required first',
    catColor: 'var(--fn-dk)', catBg: 'var(--fn-bg)',
    title: 'High-accuracy GPS asset inventory',
    oneliner: 'Every asset in your system located, attributed, and verified to 1–4 cm accuracy.',
    depts: ['Public Works', 'Public Safety'],
    deptColors: [{ bg: 'var(--w-bg)', color: 'var(--w-dk)' }, { bg: '#FDECEA', color: '#993C1D' }],
    problem: 'Paper maps and CAD drawings don\'t tell a field crew where a buried valve actually is — or what size it is. Without a verified inventory, every maintenance task starts with guesswork.',
    steps: [
      'AP provides high-accuracy GPS equipment (purchased or rented by your entity).',
      'Your crew or AP technicians walk the system and collect each asset.',
      'Location, size, material, condition, and installation year are recorded per asset.',
      'Data is uploaded, QA/QC\'d, and committed to your database.',
      'A final summary report is delivered showing coverage and any data gaps.'
    ],
    example: 'Baker City, OR completed a full water system inventory with AP — over 8,000 asset records now accessible to field crews from any mobile device.',
    exampleCity: 'Baker City, OR',
    prereqs: ['ArcGIS Online setup', 'Database templates'],
    cta: 'The foundation of every AP GIS deployment. Start here.',
    cutsheet: 'cutsheet-asset-inventory.html'
  },
  /* Data integration */
  'taxlots': {
    tier: 'Data', category: 'Third-party data integration',
    catColor: 'var(--d-dk)', catBg: 'var(--d-bg)',
    title: 'County tax lots & assessor data',
    oneliner: 'Current parcel boundaries and ownership, updated quarterly by AP.',
    depts: ['Planning', 'Public Works'],
    deptColors: [{ bg: 'var(--a-bg)', color: 'var(--a-dk)' }, { bg: 'var(--w-bg)', color: 'var(--w-dk)' }],
    problem: 'County assessor data changes constantly — new ownership, new parcel splits, new subdivisions. Stale parcel data means wrong landowner notifications and utility conflict mapping errors.',
    steps: [
      'AP sources parcel data from your county assessor\'s office on a regular schedule.',
      'Data is cleaned, projected, and loaded into your ArcGIS Online account.',
      'Attributes include parcel ID, owner name, mailing address, and site address.',
      'Updates are delivered quarterly as part of the annual management agreement.',
      'Field crews and planning staff see current ownership without doing their own lookup.'
    ],
    example: 'La Grande\'s planning department uses AP\'s tax lot layer to run land use notifications — a process that once took 2–4 hours now takes under 2 minutes per notification.',
    exampleCity: 'La Grande, OR',
    prereqs: ['ArcGIS Online setup'],
    cta: 'Required for the taxlot notification app. Foundational for planning.',
    cutsheet: 'cutsheet-data-integration.html'
  },
  'zoning': {
    tier: 'Data', category: 'Third-party data integration',
    catColor: 'var(--d-dk)', catBg: 'var(--d-bg)',
    title: 'Zoning & land use data',
    oneliner: 'City and county zoning, UGB, and city limits — always current.',
    depts: ['Planning', 'Administration'],
    deptColors: [{ bg: 'var(--a-bg)', color: 'var(--a-dk)' }, { bg: 'var(--d-bg)', color: 'var(--d-dk)' }],
    problem: 'Zoning maps go out of date as soon as a new ordinance is adopted. Planning staff answering questions from a stale layer creates liability and resident frustration.',
    steps: [
      'AP sources zoning from your city\'s GIS or planning department files.',
      'UGB, city limits, annexation boundaries, and overlay zones are included.',
      'Data is updated whenever new ordinances or actions are provided to AP.',
      'The layer is published to your public map if desired — keeping your website current automatically.'
    ],
    example: 'Cities with public-facing zoning maps on their websites report a significant reduction in routine phone inquiries to planning staff.',
    exampleCity: 'Multiple AP clients',
    prereqs: ['ArcGIS Online setup'],
    cta: 'Required for citizen maps and taxlot notifications.',
    cutsheet: 'cutsheet-data-integration.html'
  },
  'fema': {
    tier: 'Data', category: 'Third-party data integration',
    catColor: 'var(--d-dk)', catBg: 'var(--d-bg)',
    title: 'FEMA floodplains & federal data',
    oneliner: 'Flood zones, hydrography, wetlands, and PLSS layers — sourced and kept current.',
    depts: ['Planning', 'Public Works'],
    deptColors: [{ bg: 'var(--a-bg)', color: 'var(--a-dk)' }, { bg: 'var(--w-bg)', color: 'var(--w-dk)' }],
    problem: 'FEMA data is publicly available but requires technical expertise to download, project correctly, and keep updated as map amendments are issued.',
    steps: [
      'AP downloads current FEMA FIRM data for your county.',
      'National hydrography, wetlands, and PLSS section data are added.',
      'All layers are projected to match your local coordinate system.',
      'FEMA data is updated when new Flood Insurance Rate Maps are issued for your area.'
    ],
    example: 'Planning staff use the FEMA floodplain layer to quickly answer development questions — without logging into external FEMA portals.',
    exampleCity: 'Multiple AP clients',
    prereqs: ['ArcGIS Online setup'],
    cta: 'Valuable for development review and capital planning.',
    cutsheet: 'cutsheet-data-integration.html'
  },
  'citylimits': {
    tier: 'Data', category: 'Third-party data integration',
    catColor: 'var(--d-dk)', catBg: 'var(--d-bg)',
    title: 'City limits, UGB & annexations',
    oneliner: 'Authoritative boundary layers updated when actions are approved.',
    depts: ['Planning', 'Administration', 'Council'],
    deptColors: [{ bg: 'var(--a-bg)', color: 'var(--a-dk)' }, { bg: 'var(--d-bg)', color: 'var(--d-dk)' }, { bg: 'var(--fn-bg)', color: 'var(--fn-dk)' }],
    problem: 'City limit and UGB boundaries are modified by council action and need to be updated in the GIS immediately — an outdated boundary creates errors in every layer that depends on it.',
    steps: [
      'AP maintains your authoritative city limit, UGB, and annexation layers.',
      'When council approves a boundary change, AP updates the layer and re-publishes.',
      'Dependent layers (utility service areas, notification zones) are updated at the same time.',
      'The public map reflects boundary changes within AP\'s standard update window.'
    ],
    example: 'Newly annexed parcels appear in the correct service area immediately — no more manual updates by planning staff.',
    exampleCity: 'Multiple AP clients',
    prereqs: ['ArcGIS Online setup'],
    cta: 'Critical for any entity actively growing through annexation.',
    cutsheet: 'cutsheet-data-integration.html'
  },
  /* Bolt-ons — Water */
  'valve-exercising': {
    tier: 'Bolt-on', category: 'Water system capabilities',
    catColor: 'var(--w-dk)', catBg: 'var(--w-bg)',
    title: 'Valve exercising',
    oneliner: 'Track every valve turn from a phone — inspection records tied to each asset automatically.',
    depts: ['Public Works', 'Council'],
    deptColors: [{ bg: 'var(--w-bg)', color: 'var(--w-dk)' }, { bg: 'var(--fn-bg)', color: 'var(--fn-dk)' }],
    problem: 'Valve exercising programs that run on paper spreadsheets or hand-written logs lose data, create gaps in the record, and make it impossible to show council what\'s been done.',
    steps: [
      'Field crew opens Field Maps on their phone and navigates to the valve.',
      'They tap the valve, log turns, condition, and any notes in a pre-built form.',
      'The record syncs to the database automatically — no office data entry required.',
      'AP builds a dashboard showing total valves, last exercised date, and program completion.',
      'Council can view the dashboard at any time — no staff report needed.'
    ],
    example: 'Baker City, OR has logged over 8,000 valve inspection records through the AP system — a complete, searchable maintenance history for every valve in their distribution system.',
    exampleCity: 'Baker City, OR',
    prereqs: ['ArcGIS Online setup', 'Database templates', 'Asset inventory'],
    cta: 'One of the most popular bolt-ons for water systems.',
    cutsheet: 'cutsheet-valve-exercising.html'
  },
  'hydrant-testing': {
    tier: 'Bolt-on', category: 'Water system capabilities',
    catColor: 'var(--w-dk)', catBg: 'var(--w-bg)',
    title: 'Hydrant flow testing',
    oneliner: 'ISO-compliant flow test records tied to each hydrant\'s location and inspection history.',
    depts: ['Public Works', 'Public Safety'],
    deptColors: [{ bg: 'var(--w-bg)', color: 'var(--w-dk)' }, { bg: '#FDECEA', color: '#993C1D' }],
    problem: 'ISO audits require documented flow test records for each hydrant. Paper-based records are hard to compile, easy to lose, and don\'t give fire departments reliable field access.',
    steps: [
      'AP configures the hydrant layer with flow test attribute fields (gpm, static/residual/flow psi, date).',
      'Testing crew logs results from a phone — no clipboard, no transcription.',
      'Results sync to the database and are immediately visible to dispatch and fire departments.',
      'AP generates an ISO-formatted report from the database on request.',
      'Test history is preserved per hydrant — any hydrant can be queried for its full test record.'
    ],
    example: 'Hydrant flow test data integrated with the asset inventory gives fire departments reliable pre-incident knowledge of every hydrant\'s available flow.',
    exampleCity: 'Multiple AP water clients',
    prereqs: ['ArcGIS Online setup', 'Database templates', 'Asset inventory'],
    cta: 'Particularly valuable for communities pursuing ISO rating improvements.',
    cutsheet: 'cutsheet-hydrant-flow-testing.html'
  },
  'hydrant-flushing': {
    tier: 'Bolt-on', category: 'Water system capabilities',
    catColor: 'var(--w-dk)', catBg: 'var(--w-bg)',
    title: 'Hydrant flushing',
    oneliner: 'Real-time tracking for your crew or contracted fire department — with a dashboard showing program completion.',
    depts: ['Public Works', 'Public Safety'],
    deptColors: [{ bg: 'var(--w-bg)', color: 'var(--w-dk)' }, { bg: '#FDECEA', color: '#993C1D' }],
    problem: 'Annual hydrant flushing programs run by public works or contracted fire departments have no audit trail — it\'s impossible to know which hydrants were flushed, when, and by whom.',
    steps: [
      'AP configures the hydrant layer with flushing fields (date, crew, notes).',
      'Crew or fire department logs each flush from a phone app in real time.',
      'Dashboard updates immediately — showing flushed vs. remaining counts.',
      'Program completion percentage is always visible to supervision and administration.',
      'Full flushing history is preserved per hydrant for compliance and planning.'
    ],
    example: 'Boardman, OR uses the AP hydrant flushing app in partnership with their contracted fire department. The public works director can see program progress in real time from the office.',
    exampleCity: 'Boardman, OR',
    prereqs: ['ArcGIS Online setup', 'Database templates', 'Asset inventory'],
    cta: 'Easy to deploy — setup typically takes less than a day.',
    cutsheet: 'cutsheet-hydrant-flushing.html'
  },
  'tv-inspection': {
    tier: 'Bolt-on', category: 'Water / wastewater capabilities',
    catColor: 'var(--w-dk)', catBg: 'var(--w-bg)',
    title: 'TV pipe inspections',
    oneliner: 'Camera inspection findings mapped and indexed to each pipe segment — supports capital planning.',
    depts: ['Public Works', 'Administration'],
    deptColors: [{ bg: 'var(--w-bg)', color: 'var(--w-dk)' }, { bg: 'var(--d-bg)', color: 'var(--d-dk)' }],
    problem: 'TV inspection records on paper or spreadsheets lose their spatial context. Without knowing which pipes have been inspected and their condition rating, capital planning is guesswork.',
    steps: [
      'AP configures pipe segment attributes for TV inspection data (date, vendor, footage, condition rating).',
      'Inspection results — and links to video files if available — are tied to each pipe segment.',
      'A color-coded condition map shows crew-prioritized replacement candidates at a glance.',
      'Capital planning staff can sort and filter by condition rating, age, or material type.'
    ],
    example: 'Pipe condition data tied to spatial location lets engineers prioritize replacement projects with confidence — and supports grant applications with documented need.',
    exampleCity: 'Multiple AP clients',
    prereqs: ['ArcGIS Online setup', 'Database templates', 'Asset inventory'],
    cta: 'Particularly valuable for systems with aging infrastructure.'
  },
  /* Bolt-ons — WW/SW */
  'line-flushing': {
    tier: 'Bolt-on', category: 'Wastewater & stormwater capabilities',
    catColor: 'var(--g-dk)', catBg: 'var(--g-bg)',
    title: 'Wastewater line flushing',
    oneliner: 'Dashboard shows footage flushed vs. remaining — council-ready at any time.',
    depts: ['Public Works', 'Council'],
    deptColors: [{ bg: 'var(--g-bg)', color: 'var(--g-dk)' }, { bg: 'var(--fn-bg)', color: 'var(--fn-dk)' }],
    problem: 'Annual flushing programs are required under many permit conditions — but paper-based tracking makes it impossible to demonstrate completion to regulators or council.',
    steps: [
      'AP configures wastewater pipe segments with flushing attribute fields.',
      'Crew logs flushed segments by tapping the pipe on a map — footage auto-calculates.',
      'Dashboard shows total footage required, flushed to date, and remaining.',
      'Council can view program completion without waiting for a staff report.',
      'Annual flushing history is preserved for DEQ compliance documentation.'
    ],
    example: 'A single flushing season\'s data provides the documentation needed for annual NPDES permit compliance reporting.',
    exampleCity: 'Multiple AP clients',
    prereqs: ['ArcGIS Online setup', 'Database templates', 'Asset inventory'],
    cta: 'Commonly paired with manhole inspections.',
    cutsheet: 'cutsheet-line-flushing.html'
  },
  'manhole-inspection': {
    tier: 'Bolt-on', category: 'Wastewater & stormwater capabilities',
    catColor: 'var(--g-dk)', catBg: 'var(--g-bg)',
    title: 'Manhole inspections',
    oneliner: 'Condition ratings mapped and tracked — supports DEQ reporting and capital planning.',
    depts: ['Public Works', 'Administration'],
    deptColors: [{ bg: 'var(--g-bg)', color: 'var(--g-dk)' }, { bg: 'var(--d-bg)', color: 'var(--d-dk)' }],
    problem: 'Manhole condition assessments on clipboards don\'t produce the spatial picture needed for capital budgeting or regulatory reporting.',
    steps: [
      'AP configures the manhole layer with condition assessment fields (cover, frame, walls, invert).',
      'Inspection crew logs each manhole condition from a phone in the field.',
      'Color-coded map shows condition distribution across the collection system.',
      'Highest-priority manholes for repair or replacement are immediately visible.'
    ],
    example: 'Condition data mapped to each asset lets engineering staff build defensible capital improvement programs — and gives council a visual they can understand.',
    exampleCity: 'Multiple AP clients',
    prereqs: ['ArcGIS Online setup', 'Database templates', 'Asset inventory'],
    cta: 'Required by some DEQ permit conditions. Valuable for any system with aging infrastructure.',
    cutsheet: 'cutsheet-manhole-inspections.html'
  },
  'catch-basin': {
    tier: 'Bolt-on', category: 'Wastewater & stormwater capabilities',
    catColor: 'var(--g-dk)', catBg: 'var(--g-bg)',
    title: 'Catch basin cleaning',
    oneliner: 'Cleaning records mapped per basin — supports MS4 Phase II permit compliance.',
    depts: ['Public Works', 'Administration'],
    deptColors: [{ bg: 'var(--g-bg)', color: 'var(--g-dk)' }, { bg: 'var(--d-bg)', color: 'var(--d-dk)' }],
    problem: 'MS4 stormwater permits require documented catch basin maintenance — paper records are difficult to compile into the annual report format regulators require.',
    steps: [
      'AP configures the catch basin layer with cleaning fields (date, crew, cubic feet removed).',
      'Crew logs each cleaning from a phone app — no paper required.',
      'Annual cleaning history is mapped per basin.',
      'AP generates the compliance summary report from the database on request.'
    ],
    example: 'Cities with MS4 Phase II permits use the catch basin layer to document compliance — eliminating the annual scramble to pull together paper records.',
    exampleCity: 'Multiple AP clients',
    prereqs: ['ArcGIS Online setup', 'Database templates', 'Asset inventory'],
    cta: 'Required for MS4 permit holders. Useful for any stormwater program.',
    cutsheet: 'cutsheet-catch-basin-cleaning.html'
  },
  /* Bolt-ons — Admin */
  'taxlot-notify': {
    tier: 'Bolt-on', category: 'Administration capabilities',
    catColor: 'var(--a-dk)', catBg: 'var(--a-bg)',
    title: 'Taxlot notification app',
    oneliner: 'Land use notification lists in under 2 minutes — from days to seconds.',
    depts: ['Planning', 'Administration'],
    deptColors: [{ bg: 'var(--a-bg)', color: 'var(--a-dk)' }, { bg: 'var(--d-bg)', color: 'var(--d-dk)' }],
    problem: 'Generating a mailing list for a land use notification requires a planner to manually look up each parcel within the notification radius and compile owner addresses — a 2–4 hour process per application.',
    steps: [
      'Planner draws the notification radius on the map around the subject parcel.',
      'The app automatically selects all parcels within that radius.',
      'Owner names and mailing addresses are pulled from the assessor data layer.',
      'A formatted mailing list is exported in under 2 minutes — ready to print or mail-merge.'
    ],
    example: 'La Grande, OR reduced land use notification prep time from 2–4 hours per application to under 2 minutes — recovering approximately 120 hours of planner time per year for a city processing 20–30 notifications.',
    exampleCity: 'La Grande, OR',
    prereqs: ['ArcGIS Online setup', 'County tax lot data', 'City limits layer'],
    cta: 'The fastest ROI of any AP GIS bolt-on for cities with active planning departments.',
    cutsheet: 'cutsheet-taxlot-notification.html'
  },
  'citizen-maps': {
    tier: 'Bolt-on', category: 'Administration capabilities',
    catColor: 'var(--a-dk)', catBg: 'var(--a-bg)',
    title: 'Citizen engagement maps',
    oneliner: 'Public-facing maps embedded on your city website — residents find answers without calling.',
    depts: ['Administration', 'General public'],
    deptColors: [{ bg: 'var(--d-bg)', color: 'var(--d-dk)' }, { bg: 'var(--g-bg)', color: 'var(--g-dk)' }],
    problem: 'Residents call City Hall dozens of times per week to ask questions that a public map could answer: Is this parcel in the city limits? What\'s the zoning? Where does utility service end?',
    steps: [
      'AP configures a public-facing map with layers you authorize for public viewing.',
      'Common layers: city limits, zoning, utility service areas, parcel info, city projects.',
      'The map is published as an embeddable widget that goes on your city website.',
      'No resident login required — the map works on any device, including mobile.',
      'AP updates the layers as part of the annual management agreement.'
    ],
    example: 'Boardman, OR and La Grande, OR both have public maps embedded on their city websites. Residents can answer basic zoning and utility questions themselves — reducing routine staff call volume.',
    exampleCity: 'Boardman, OR · La Grande, OR',
    prereqs: ['ArcGIS Online setup', 'Zoning data', 'City limits layer'],
    cta: 'Low cost to deploy. High visibility with elected officials and the public.',
    cutsheet: 'cutsheet-citizen-maps.html'
  },
  'dashboards': {
    tier: 'Bolt-on', category: 'Administration capabilities',
    catColor: 'var(--a-dk)', catBg: 'var(--a-bg)',
    title: 'Reporting dashboards',
    oneliner: 'Operational data becomes council-ready dashboards — automatically.',
    depts: ['Administration', 'Council'],
    deptColors: [{ bg: 'var(--d-bg)', color: 'var(--d-dk)' }, { bg: 'var(--fn-bg)', color: 'var(--fn-dk)' }],
    problem: 'When council asks "how many hydrants did we flush this year?" the public works director shouldn\'t have to spend two days compiling the answer.',
    steps: [
      'AP builds an ArcGIS Dashboard connected to your operational data layers.',
      'Dashboard shows counters, charts, and maps updated in real time as field data comes in.',
      'Common panels: maintenance program completion, asset condition distribution, inspection history.',
      'Dashboards can be shared with council, the public, or kept internal — depending on your preference.',
      'No technical skill required to read the dashboard — it updates itself.'
    ],
    example: 'Cities with operational dashboards report that council Q&A sessions about public works are shorter and more productive — because the data is visible to everyone in the room simultaneously.',
    exampleCity: 'Multiple AP clients',
    prereqs: ['ArcGIS Online setup', 'At least one operational bolt-on (flushing, exercising, etc.)'],
    cta: 'Highest-visibility deliverable for elected officials.',
    cutsheet: 'cutsheet-dashboards.html'
  }
};

function renderBlockDetail(id) {
  var panel = document.getElementById('block-detail');
  if (!panel) return;
  var d = blockData[id];
  if (!d) { panel.classList.remove('bd-visible'); return; }

  var deptTagsHtml = (d.depts || []).map(function (dep, i) {
    var c = d.deptColors && d.deptColors[i] ? d.deptColors[i] : { bg: 'var(--slate)', color: 'var(--text-2)' };
    return '<span class="bdp-tag" style="background:' + c.bg + ';color:' + c.color + '">' + dep + '</span>';
  }).join('');

  var stepsHtml = (d.steps || []).map(function (s) { return '<li>' + s + '</li>'; }).join('');
  var prereqsHtml = (d.prereqs || []).map(function (p) { return '<span class="bdp-prereq-chip">' + p + '</span>'; }).join('');

  panel.innerHTML =
    '<div class="bdp-header">' +
    '  <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:.75rem">' +
    '    <div class="bdp-category" style="color:' + d.catColor + '">' + d.category + '</div>' +
    (d.cutsheet ? '    <a href="cut-sheets/' + d.cutsheet + '" target="_blank" class="btn btn--sm" style="background:var(--amber);color:#fff;font-weight:600;flex-shrink:0"><i class="ti ti-file-text"></i> Cut sheet</a>' : '') +
    '  </div>' +
    '  <div class="bdp-title">' + d.title + '</div>' +
    '  <div class="bdp-oneliner">' + d.oneliner + '</div>' +
    '  <div class="bdp-tags">' + deptTagsHtml + '</div>' +
    '</div>' +
    '<div class="bdp-body">' +
    '  <div class="bdp-problem-box"><div class="bdp-problem-label">The problem this solves</div><div class="bdp-problem-text">' + d.problem + '</div></div>' +
    '  <div class="bdp-how-label">How it works</div>' +
    '  <ol class="bdp-steps">' + stepsHtml + '</ol>' +
    '  <div class="bdp-example"><div class="bdp-example-label">In practice — ' + d.exampleCity + '</div><div class="bdp-example-text">' + d.example + '</div></div>' +
    '  <div class="bdp-prereq-label">Prerequisites</div>' +
    '  <div class="bdp-prereqs">' + prereqsHtml + '</div>' +
    '</div>' +
    '<div class="bdp-footer">' +
    '  <span class="text-sm text-muted">' + d.cta + '</span>' +
    '  <a href="get-started.html" class="btn btn--primary btn--sm">Talk to Rusty</a>' +
    '</div>';

  panel.classList.add('bd-visible');
  panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function selectBlock(id) {
  document.querySelectorAll('.bd-block').forEach(function (b) { b.classList.remove('bd-active'); });
  var el = document.getElementById('block-' + id);
  if (el) el.classList.add('bd-active');
  renderBlockDetail(id);
}

/* ── Maturity Continuum ── */
var continuumStages = [
  {
    label: 'No GIS', sub: 'Starting from scratch',
    title: 'Stage 1 — Starting from scratch',
    sub2: 'Paper maps, spreadsheets, and institutional knowledge in one person\'s head.',
    have: ['Some paper system maps (often outdated)', 'Field crews who know the system informally'],
    need: ['ArcGIS Online account', 'Database templates', 'GPS inventory', 'Management agreement'],
    haveIcon: 'ti-check', needIcon: 'ti-arrow-right',
    haveColor: 'var(--text-3)', needColor: 'var(--amber)'
  },
  {
    label: 'Basic GIS', sub: 'Assets located, not leveraged',
    title: 'Stage 2 — Assets located, not yet leveraged',
    sub2: 'You have a GIS system and an asset inventory, but it\'s not being used for field operations.',
    have: ['ArcGIS Online account (possibly unused)', 'Some asset data (possibly incomplete)', 'Basic map views'],
    need: ['Database audit and remediation', 'Mobile field apps configured', 'Operational bolt-ons', 'Staff refresher training'],
    haveIcon: 'ti-check', needIcon: 'ti-arrow-right',
    haveColor: 'var(--g-md)', needColor: 'var(--amber)'
  },
  {
    label: 'Operational', sub: 'Field crews using GIS daily',
    title: 'Stage 3 — Operational GIS',
    sub2: 'Field crews are logging work in GIS. Data is accumulating. Reporting is improving.',
    have: ['Working asset inventory', 'Field crews using mobile apps', 'Basic maintenance tracking'],
    need: ['Dashboards for council and administration', 'Data integration (tax lots, zoning)', 'Public-facing maps', 'Additional bolt-ons'],
    haveIcon: 'ti-check', needIcon: 'ti-arrow-right',
    haveColor: 'var(--g-md)', needColor: 'var(--amber)'
  },
  {
    label: 'Advanced', sub: 'Cross-department platform',
    title: 'Stage 4 — Fully integrated platform',
    sub2: 'GIS is embedded across departments — planning, public safety, administration, and public communications.',
    have: ['All utility systems inventoried', 'Full suite of field apps deployed', 'Dashboards and reporting in place', 'Cross-department data layers', 'Public engagement maps'],
    need: ['Ongoing management and updates', 'New bolt-ons as capabilities expand', 'Annual data refresh'],
    haveIcon: 'ti-check', needIcon: 'ti-arrow-right',
    haveColor: 'var(--g-md)', needColor: 'var(--w-md)'
  }
];

function selectStage(idx) {
  var stages = document.querySelectorAll('.ct-stage');
  stages.forEach(function (s, i) {
    s.classList.toggle('ct-active', i === idx);
  });
  var detail = document.getElementById('continuum-detail');
  if (!detail) return;
  var s = continuumStages[idx];
  var haveHtml = s.have.map(function (h) {
    return '<li><i class="ti ' + s.haveIcon + '" style="color:' + s.haveColor + '"></i>' + h + '</li>';
  }).join('');
  var needHtml = s.need.map(function (n) {
    return '<li><i class="ti ' + s.needIcon + '" style="color:' + s.needColor + '"></i>' + n + '</li>';
  }).join('');
  detail.innerHTML =
    '<div class="cd-head"><div class="cd-head-title">' + s.title + '</div><div class="cd-head-sub">' + s.sub2 + '</div></div>' +
    '<div class="cd-body">' +
    '  <div><div class="cd-col-label">What you likely have</div><ul class="cd-list">' + haveHtml + '</ul></div>' +
    '  <div><div class="cd-col-label">What AP adds next</div><ul class="cd-list">' + needHtml + '</ul></div>' +
    '</div>';
}

/* ── Department tabs (Who Benefits) ── */
var deptConfig = [
  { key: 'pw',   label: 'Public Works',         color: 'var(--w-md)', bg: 'var(--w-bg)', icon: 'ti-backhoe' },
  { key: 'ps',   label: 'Public Safety',         color: '#993C1D',    bg: '#FDECEA',     icon: 'ti-firetruck' },
  { key: 'plan', label: 'Planning',              color: 'var(--a-md)', bg: 'var(--a-bg)', icon: 'ti-pencil-ruler' },
  { key: 'adm',  label: 'Administration',        color: 'var(--d-md)', bg: 'var(--d-bg)', icon: 'ti-building' },
  { key: 'elec', label: 'Elected Leadership',    color: 'var(--navy)', bg: 'var(--navy-light)', icon: 'ti-speakerphone' },
  { key: 'pub',  label: 'General Public',        color: 'var(--g-md)', bg: 'var(--g-bg)', icon: 'ti-world' }
];

function switchDept(idx) {
  document.querySelectorAll('.dept-tab').forEach(function (t, i) {
    t.classList.toggle('dt-active', i === idx);
  });
  document.querySelectorAll('.dept-panel').forEach(function (p, i) {
    p.classList.toggle('dp-active', i === idx);
  });
  document.querySelectorAll('.dn-dot').forEach(function (d, i) {
    d.classList.toggle('dn-active', i === idx);
  });
  window._deptIdx = idx;
}

function stepDept(dir) {
  var idx = (window._deptIdx || 0) + dir;
  var n = document.querySelectorAll('.dept-panel').length;
  idx = Math.max(0, Math.min(n - 1, idx));
  switchDept(idx);
}

/* ── Map tooltip ── */
function showMapTip(event, name, type, services, tipId) {
  var tip = document.getElementById(tipId);
  if (!tip) return;
  var rect = event.currentTarget.closest('.map-svg-wrap').getBoundingClientRect();
  tip.innerHTML = '<strong>' + name + '</strong><span>' + type + ' · ' + services + '</span>';
  tip.style.left = (event.clientX - rect.left + 10) + 'px';
  tip.style.top  = (event.clientY - rect.top  - 38) + 'px';
  tip.style.display = 'block';
}
function hideMapTip(tipId) {
  var tip = document.getElementById(tipId);
  if (tip) tip.style.display = 'none';
}

/* ── Self Assessment ── */
var assessScores = {};
var assessAnswers = {};
var assessTotal = 8;

function assessRate(qid, val, btn) {
  var prev = assessScores[qid];
  if (prev === undefined) { /* new answer */ }
  assessScores[qid] = val;
  btn.closest('.scale-row').querySelectorAll('.scale-btn').forEach(function (b) { b.classList.remove('sb-sel'); });
  btn.classList.add('sb-sel');
  checkAssessComplete();
}

function assessYN(qid, val, btn) {
  assessAnswers[qid] = val;
  btn.closest('.yn-row').querySelectorAll('.yn-btn').forEach(function (b) { b.classList.remove('yn-yes', 'yn-no'); });
  btn.classList.add(val === 'yes' ? 'yn-yes' : 'yn-no');
  checkAssessComplete();
}

function checkAssessComplete() {
  var done = Object.keys(assessScores).length + Object.keys(assessAnswers).length;
  var note = document.getElementById('assess-note');
  var btn  = document.getElementById('assess-submit');
  var rem  = assessTotal - done;
  if (note) note.textContent = rem > 0 ? rem + ' question' + (rem > 1 ? 's' : '') + ' remaining' : 'All questions answered.';
  if (btn) { btn.disabled = rem > 0; btn.style.opacity = rem > 0 ? '.4' : '1'; }
}

function showAssessResult() {
  var total = 0;
  ['q1','q3','q6'].forEach(function (k) { if (assessScores[k] !== undefined) total += (6 - assessScores[k]); });
  ['q2','q4'].forEach(function (k) { if (assessScores[k] !== undefined) total += assessScores[k]; });
  total += assessAnswers.q5 === 'yes' ? 5 : 1;
  total += assessAnswers.q7 === 'yes' ? 5 : 1;
  total += assessAnswers.q8 === 'no'  ? 4 : 2;
  var pct = Math.round((total / 40) * 100);
  var title, sub, reco, bg, tc;
  if (pct >= 70) {
    title = 'Strong candidate for GIS'; sub = 'Multiple high-impact opportunities identified';
    reco = '<strong>Your responses suggest GIS could have immediate, significant impact across several areas of your operation.</strong> Asset location uncertainty, staff knowledge retention, and council reporting are likely your most urgent pain points. Rusty would recommend starting with a single utility inventory — probably water — to get a foundation in place quickly, then layering in field inspection tracking and dashboards within the first year.';
    bg = 'var(--navy)'; tc = '#fff';
  } else if (pct >= 45) {
    title = 'Good candidate — clear starting point'; sub = 'One or two areas where GIS would help most';
    reco = '<strong>Your responses show a clear area where GIS would add the most value right now.</strong> You may already have some processes in place that work reasonably well — GIS would complement and strengthen them rather than replace them. Rusty would help you identify the highest-value starting point and scope a proposal that fits your budget and capacity.';
    bg = 'var(--w-md)'; tc = '#fff';
  } else {
    title = 'Early stage — worth a conversation'; sub = 'Your current systems may be working adequately';
    reco = '<strong>Your responses suggest your current processes are handling things adequately.</strong> That said, even well-run cities find value in GIS for compliance documentation, council reporting, and protecting institutional knowledge before experienced staff retire. A brief conversation with Rusty costs nothing.';
    bg = 'var(--slate-dk)'; tc = 'var(--text-1)';
  }
  var circle = document.getElementById('rp-circle');
  if (circle) { circle.style.background = bg; circle.style.color = tc; circle.textContent = pct + '%'; }
  var el;
  if ((el = document.getElementById('rp-title')))  el.textContent   = title;
  if ((el = document.getElementById('rp-sub')))    el.textContent   = sub;
  if ((el = document.getElementById('rp-reco')))   el.innerHTML     = reco;
  if ((el = document.getElementById('rp-reco')))   el.style.background = pct >= 70 ? 'var(--navy-light)' : pct >= 45 ? 'var(--w-bg)' : 'var(--slate)';
  var rp = document.getElementById('result-panel');
  if (rp) { rp.style.display = 'block'; rp.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
}

function resetAssess() {
  assessScores = {}; assessAnswers = {};
  document.querySelectorAll('.scale-btn').forEach(function (b) { b.classList.remove('sb-sel'); });
  document.querySelectorAll('.yn-btn').forEach(function (b) { b.classList.remove('yn-yes', 'yn-no'); });
  var rp = document.getElementById('result-panel');
  if (rp) rp.style.display = 'none';
  var note = document.getElementById('assess-note');
  if (note) note.textContent = 'Answer all 8 questions to see your results.';
  var btn = document.getElementById('assess-submit');
  if (btn) { btn.disabled = true; btn.style.opacity = '.4'; }
}

/* ── Contact form ── */
function submitContactForm() {
  var form = document.getElementById('contact-form');
  var success = document.getElementById('form-success');
  var name = document.getElementById('cf-name');
  var email = document.getElementById('cf-email');
  var entity = document.getElementById('cf-entity');
  var errors = [];
  if (!name || !name.value.trim())   errors.push('Name is required.');
  if (!email || !email.value.trim()) errors.push('Email is required.');
  if (!entity || !entity.value.trim()) errors.push('Entity name is required.');
  if (errors.length) { alert(errors.join('\n')); return; }
  if (form) form.style.display = 'none';
  if (success) success.style.display = 'block';
}

/* ── Responsibility grid ── */
function showRespBenefit(side, name, icon, benefit) {
  var panel = document.getElementById('resp-benefit-' + side);
  if (!panel) return;
  panel.innerHTML = '<strong>' + name + '</strong> — ' + benefit;
  panel.classList.add('rg-visible');
}

/* ── Init on DOM ready ── */
document.addEventListener('DOMContentLoaded', function () {
  initMobileNav();
  setActiveNav();
  initFAQ();
  if (typeof selectStage === 'function') { try { selectStage(0); } catch(e){} }
  if (typeof switchDept === 'function')  { try { switchDept(0); } catch(e){} }
  window._deptIdx = 0;
});

// ── Sticky sub-nav scroll-spy ─────────────────────────────────
(function() {
  var subnav = document.getElementById('page-subnav');
  if (!subnav) return;

  var links = subnav.querySelectorAll('.psn-link');
  if (!links.length) return;

  // Build list of {id, el, link}
  var sections = [];
  links.forEach(function(link) {
    var href = link.getAttribute('href');
    if (!href || href[0] !== '#') return;
    var id = href.slice(1);
    // Support both direct id on element and nearby anchor spans
    var el = document.getElementById(id);
    if (el) sections.push({ id: id, el: el, link: link });
  });

  var navH = 56 + 40; // main nav + sub-nav combined height

  function onScroll() {
    var scrollY = window.scrollY || window.pageYOffset;
    var active = null;

    sections.forEach(function(s) {
      var top = s.el.getBoundingClientRect().top + scrollY - navH - 8;
      if (scrollY >= top) active = s;
    });

    links.forEach(function(l) { l.classList.remove('psn-active'); });
    if (active) {
      active.link.classList.add('psn-active');
      // Scroll the sub-nav to keep active link visible
      var linkRect = active.link.getBoundingClientRect();
      var navRect  = subnav.getBoundingClientRect();
      if (linkRect.right > navRect.right) {
        subnav.querySelector('.page-subnav-inner').scrollLeft += linkRect.right - navRect.right + 20;
      } else if (linkRect.left < navRect.left) {
        subnav.querySelector('.page-subnav-inner').scrollLeft -= navRect.left - linkRect.left + 20;
      }
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run on load

  // Smooth-scroll with offset when clicking sub-nav links
  links.forEach(function(link) {
    link.addEventListener('click', function(e) {
      var href = this.getAttribute('href');
      if (!href || href[0] !== '#') return;
      var target = document.getElementById(href.slice(1));
      if (!target) return;
      e.preventDefault();
      var top = target.getBoundingClientRect().top + window.scrollY - navH - 4;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });
})();

// ── Services page block diagram interaction ───────────────────
var svcCurrent = null;

function svcSelect(id) {
  var detail = document.getElementById('block-detail');
  if (!detail) return;

  // Reset all blocks
  document.querySelectorAll('.svc-block').forEach(function(b) {
    b.classList.remove('svc-selected', 'svc-dimmed');
  });

  // Toggle off if same block clicked again
  if (svcCurrent === id) {
    svcCurrent = null;
    detail.classList.remove('bd-visible');
    detail.innerHTML = '<div class="svc-detail-placeholder"><i class="ti ti-hand-click"></i>Select any service block above to see full details</div>';
    return;
  }

  // Dim all, highlight selected
  document.querySelectorAll('.svc-block').forEach(function(b) {
    b.classList.add('svc-dimmed');
  });
  var sel = document.getElementById('sblk-' + id);
  if (sel) {
    sel.classList.remove('svc-dimmed');
    sel.classList.add('svc-selected');
  }

  svcCurrent = id;
  renderBlockDetail(id);  // writes HTML + adds bd-visible

  // Smooth scroll to detail panel
  setTimeout(function() {
    detail.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, 60);
}
