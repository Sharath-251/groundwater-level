import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const ENV_PATH = path.join(ROOT, '.env');

function readSiteUrl() {
  if (process.env.VITE_SITE_URL) return process.env.VITE_SITE_URL.replace(/\/$/, '');
  if (fs.existsSync(ENV_PATH)) {
    const raw = fs.readFileSync(ENV_PATH, 'utf-8');
    const m = raw.match(/^VITE_SITE_URL=(.+)$/m);
    if (m) return m[1].trim().replace(/\/$/, '');
  }
  return 'https://groundwater-trend-dashboard.vercel.app';
}

const SITE_URL = readSiteUrl();
const template = fs.readFileSync(path.join(DIST, 'index.html'), 'utf-8');
const districtsIdx = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'public', 'data', 'districts.json'), 'utf-8')
);
const lastUpdated = districtsIdx.lastUpdated || '2026-11-26';
const coveredDistricts = districtsIdx.districts.filter((d) => d.wellCount > 0);
const totalWells = districtsIdx.districts.reduce((a, d) => a + d.wellCount, 0);

const staticRoutes = [
  {
    route: '/',
    title: 'Groundwater Trend Dashboard | Karnataka Patterns',
    description: `Explore historical CGWB groundwater depth patterns alongside IMD monthly rainfall across ${coveredDistricts.length} monitored Karnataka districts.`,
    h1: 'Groundwater Trend Analysis and Observation Dashboard',
    body: `<p>Explore empirical groundwater depth fluctuations across ${totalWells} Central Ground Water Board (CGWB) observation wells in Karnataka, paired with official IMD district rainfall records. Patterns shown depict observational associations only and do not establish causation.</p><nav aria-label="Main"><a href="/districts">Browse All 31 Districts</a> | <a href="/dashboard">Interactive Dashboard</a> | <a href="/map">View Wells Map</a> | <a href="/data-and-methods">Data &amp; Methods</a> | <a href="/about">About</a></nav>`,
    jsonLd: { '@context': 'https://schema.org', '@type': 'WebSite', name: 'Groundwater Trend Dashboard', url: SITE_URL },
  },
  {
    route: '/districts',
    title: 'Karnataka Districts Groundwater Coverage',
    description: `Browse all 31 Karnataka districts with ${totalWells} CGWB observation wells, Theil-Sen water table slopes, and IMD rainfall coverage.`,
    h1: 'Karnataka District Groundwater Directory',
    body: `<p>Directory of all 31 Karnataka districts (${coveredDistricts.length} with CGWB wells). Vijayanagara is marked No data (carved from Ballari in 2021).</p><ul>${coveredDistricts
      .map((d) => `<li><a href="/districts/${d.slug}">${d.name} (${d.wellCount} wells)</a></li>`)
      .join('')}</ul>`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Districts' },
      ],
    },
  },
  {
    route: '/dashboard',
    title: 'Groundwater Level Trends & Rainfall Charts',
    description: 'Analyze historical CGWB groundwater depth variations, pre/post-monsoon changes, and IMD rainfall correlations across all Karnataka districts.',
    h1: 'Interactive Groundwater Level & Rainfall Dashboard',
    body: `<p>Interactive hydrographs with inverted depth axis (m bgl), monthly rainfall bars (mm), and CSV export. <a href="/districts">Browse Districts</a></p>`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Dashboard' },
      ],
    },
  },
  {
    route: '/map',
    title: 'Observation Wells Spatial Map | Karnataka',
    description: `Interactive Leaflet map of ${totalWells} CGWB groundwater observation wells across Karnataka coloured by Theil-Sen water-table trend.`,
    h1: 'Spatial Distribution of Observation Wells',
    body: `<p>Interactive spatial map of ${totalWells} CGWB wells across Karnataka. Geotagged recharge structure coordinates are unavailable in open data. <a href="/data-and-methods">Data &amp; Methods</a></p>`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Map' },
      ],
    },
  },
  {
    route: '/data-and-methods',
    title: 'Data Sources & Analytical Methods | Groundwater',
    description: 'Official CGWB and IMD data sources, cleaning thresholds, Theil-Sen slope rules, deseasonalized correlation, and known Karnataka data gaps.',
    h1: 'Hydrological Data Sources, Thresholds & Methods',
    body: `<p>Documentation of CGWB (May 1996-Jan 2017) and IMD (2004-2010) datasets, flagging rules, Theil-Sen thresholds (&ge;5 years, &ge;60% coverage), and strict no-causation policy.</p>`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Data & Methods' },
      ],
    },
  },
  {
    route: '/about',
    title: 'About the Groundwater Trend Monitoring Project',
    description: 'Learn about the Groundwater Trend Dashboard initiative, our objective to visualize aquifer patterns, and vital caveats regarding causal attribution.',
    h1: 'About the Groundwater Trend Observation Initiative',
    body: `<p>An open observational platform visualizing historical water-table behavior across Karnataka without making unverified causal claims. <a href="/districts">Explore Districts</a></p>`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'About' },
      ],
    },
  },
  {
    route: '/404',
    title: 'Page Not Found | Groundwater Trend Dashboard',
    description: 'The requested page could not be found on Groundwater Trend Dashboard. Return to the dashboard or browse Karnataka districts.',
    h1: '404: Page Not Found',
    body: `<p>Page not found. <a href="/dashboard">Go to Dashboard</a> | <a href="/districts">Browse Districts</a> | <a href="/">Overview</a></p>`,
    noIndex: true,
  },
];

const districtRoutes = coveredDistricts.map((d) => {
  const title = `${d.name} Groundwater Trends (${d.wellCount} Wells)`.slice(0, 60);
  const desc = `Observed groundwater depth trends for ${d.wellCount} CGWB wells in ${d.name}, Karnataka (latest ${d.latestGroundwaterDate || 'N/A'}).`.slice(0, 155);
  return {
    route: `/districts/${d.slug}`,
    title,
    description: desc,
    h1: `${d.name} District Groundwater Observations`,
    body: `<nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/districts">Districts</a> / <span>${d.name}</span></nav><p>${d.name} has ${d.wellCount} CGWB observation wells (${d.wellsWithTrend} meeting trend thresholds). Latest groundwater reading: ${d.latestGroundwaterDate}. <a href="/map?district=${d.slug}">View on Map</a></p>`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Dataset',
      name: `${d.name} Groundwater Observation Well Trends`,
      description: desc,
      url: `${SITE_URL}/districts/${d.slug}`,
      temporalCoverage: `1996-05/${d.latestGroundwaterDate || '2017-01'}`,
      spatialCoverage: { '@type': 'Place', name: `${d.name} District, Karnataka, India` },
      variableMeasured: ['Depth to groundwater level (m bgl)', 'Monthly rainfall (mm)'],
      creator: { '@type': 'Organization', name: 'Central Ground Water Board (CGWB) & India Meteorological Department (IMD)' },
      license: 'https://data.gov.in/government-open-data-use-policy',
    },
  };
});

const allPages = [...staticRoutes, ...districtRoutes];

function renderPageHtml(page) {
  const canonical = `${SITE_URL}${page.route}`;
  const ogImg = `${SITE_URL}/og-image.svg`;
  let html = template;
  html = html.replace(/<title[^>]*>[\s\S]*?<\/title>/i, `<title data-rh="true">${page.title}</title>`);
  html = html.replace(/<meta[^>]*name="description"[^>]*>\s*/gi, '');
  const headAdditions = [
    `<meta data-rh="true" name="description" content="${page.description.replace(/"/g, '&quot;')}" />`,
    `<link rel="canonical" href="${canonical}" />`,
    `<meta property="og:title" content="${page.title.replace(/"/g, '&quot;')}" />`,
    `<meta property="og:description" content="${page.description.replace(/"/g, '&quot;')}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:image" content="${ogImg}" />`,
    `<meta property="og:image:alt" content="Groundwater Trend Dashboard Karnataka" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${page.title.replace(/"/g, '&quot;')}" />`,
    `<meta name="twitter:description" content="${page.description.replace(/"/g, '&quot;')}" />`,
    `<meta name="twitter:image" content="${ogImg}" />`,
    `<meta name="twitter:image:alt" content="Groundwater Trend Dashboard Karnataka" />`,
    page.noIndex ? `<meta name="robots" content="noindex, nofollow" />` : '',
    page.jsonLd ? `<script type="application/ld+json">${JSON.stringify(page.jsonLd)}</script>` : '',
  ]
    .filter(Boolean)
    .join('\n    ');

  html = html.replace('</head>', `    ${headAdditions}\n  </head>`);
  html = html.replace(
    '<div id="root"></div>',
    `<div id="root"><main class="container"><h1>${page.h1}</h1>${page.body}</main></div>`
  );
  return html;
}

for (const page of allPages) {
  const html = renderPageHtml(page);
  if (page.route === '/') {
    fs.writeFileSync(path.join(DIST, 'index.html'), html, 'utf-8');
  } else if (page.route === '/404') {
    fs.writeFileSync(path.join(DIST, '404.html'), html, 'utf-8');
  } else {
    const outDir = path.join(DIST, page.route.slice(1));
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8');
  }
}

// Generate sitemap.xml (exclude /404 and noIndex)
const indexable = allPages.filter((p) => !p.noIndex);
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexable
  .map(
    (p) => `  <url>
    <loc>${SITE_URL}${p.route}</loc>
    <lastmod>${lastUpdated}</lastmod>
  </url>`
  )
  .join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemapXml, 'utf-8');

// Generate robots.txt
const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;
fs.writeFileSync(path.join(DIST, 'robots.txt'), robotsTxt, 'utf-8');

// Generate llms.txt
const llmsTxt = `# Groundwater Trend Dashboard

> Observational hydrology portal tracking groundwater depth patterns and rainfall across Karnataka, India.

## Key Pages
- Overview: ${SITE_URL}/
- Districts Directory (All 31 Districts): ${SITE_URL}/districts
- Interactive Dashboard: ${SITE_URL}/dashboard
- Spatial Wells Map: ${SITE_URL}/map
- Data Sources & Methods: ${SITE_URL}/data-and-methods
- About: ${SITE_URL}/about

## Official Data Sources
- Groundwater: Central Ground Water Board (CGWB) via India-WRIS (${totalWells} observation wells, May 1996 - Jan 2017, units: metres below ground level).
- Rainfall: India Meteorological Department (IMD) district monthly bulletins (2004 - 2010, units: mm).
- Recharge Structures: Unavailable at geotagged structure level in open government databases (0 records; never fabricated).

## Methodological Caveats
- Observational patterns only: association does not establish causation.
- Seasonal cycle is removed before computing rainfall-depth correlation.
- Wells with <5 years span or <60% expected quarterly readings are marked "insufficient data".
`;
fs.writeFileSync(path.join(DIST, 'llms.txt'), llmsTxt, 'utf-8');

console.log(`Prerendered ${allPages.length} pages, sitemap.xml (${indexable.length} URLs), robots.txt, and llms.txt.`);
