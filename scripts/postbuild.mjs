import { mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const distDir = join(process.cwd(), "dist");
const indexFile = join(distDir, "index.html");
const notFoundFile = join(distDir, "404.html");
const nojekyllFile = join(distDir, ".nojekyll");
const sitemapFile = join(distDir, "sitemap.xml");
const robotsFile = join(distDir, "robots.txt");

const routeMeta = {
  portfolio: {
    title: "Orlando Portrait Portfolio | KB Visualz",
    description:
      "Portrait portfolio from Orlando photographer KB Visualz: studio, couples, family and creative portraits photographed across Central Florida.",
    keywords:
      "Orlando portrait portfolio, portrait photography portfolio Orlando, Central Florida portraits, studio portraits Orlando, family portraits Orlando, engagement portraits Orlando",
    url: "https://kb-visualz.com/portfolio/"
  },
  about: {
    title: "Ken Brisenold, Orlando Portrait Photographer | KB Visualz",
    description:
      "Meet Ken Brisenold, the Orlando photographer behind KB Visualz. A military veteran and UCF graduate photographing portraits in Central Florida since 2018.",
    keywords:
      "Ken Brisenold, KB Visualz, Orlando portrait photographer, Central Florida photographer, UCF photographer, Florida portrait photography",
    url: "https://kb-visualz.com/about/"
  },
  pricing: {
    title: "Orlando Portrait Photography Prices | KB Visualz",
    description:
      "Orlando portrait photography pricing: Signature is one hour with 15 edited portraits for $250. Legacy is two hours with 30 edited portraits for $400.",
    keywords:
      "Orlando portrait photography pricing, Orlando photographer prices, portrait session pricing Orlando, graduation photos Orlando pricing, branding portraits Orlando pricing",
    url: "https://kb-visualz.com/pricing/"
  }
};

const notFoundMeta = {
  title: "Page Not Found | KB Visualz",
  description:
    "This KB Visualz page could not be found. Use the site navigation to return to Orlando portrait photography work, pricing, or booking information.",
  keywords:
    "KB Visualz, Orlando portrait photographer, Central Florida portrait photography",
  url: "https://kb-visualz.com/404.html",
  robots: "noindex, follow"
};

const summaries = {
  home: {
    heading: "KB Visualz — Orlando portrait photographer",
    body: "Ken Brisenold photographs graduation, prom, family, branding, fashion, studio and creative portraits in Orlando and Central Florida.",
    links: '<a href="/portfolio">Portfolio</a> · <a href="/pricing">Pricing</a> · <a href="/about">About</a> · <a href="/#contact">Contact</a>'
  },
  portfolio: {
    heading: "Portfolio — KB Visualz",
    body: "Studio, family, couples and creative portrait work photographed in Orlando and Central Florida.",
    links: '<a href="/">Home</a> · <a href="/pricing">Pricing</a> · <a href="/about">About</a> · <a href="/#contact">Contact</a>'
  },
  about: {
    heading: "About Ken Brisenold — KB Visualz",
    body: "Ken Brisenold is a military veteran and UCF graduate who photographs portraits in Orlando and Central Florida.",
    links: '<a href="/">Home</a> · <a href="/portfolio">Portfolio</a> · <a href="/pricing">Pricing</a> · <a href="/#contact">Contact</a>'
  },
  pricing: {
    heading: "Session pricing — KB Visualz",
    body: "Signature is a one-hour portrait session with 15 edited images. Legacy is a two-hour session with 30 edited images. Studio rental is separate.",
    links: '<a href="/">Home</a> · <a href="/portfolio">Portfolio</a> · <a href="/about">About</a> · <a href="/#contact">Contact</a>'
  }
};

const withSummary = (html, summary) =>
  html.replace(
    '<div id="root"></div>',
    `<div id="root"></div>
    <noscript>
      <div style="max-width:42rem;margin:4rem auto;padding:0 1rem;font-family:system-ui,-apple-system,sans-serif;line-height:1.6;color:#1c1917">
        <h1 style="font-size:1.75rem;margin:0 0 1rem">${summary.heading}</h1>
        <p style="margin:0 0 1rem">${summary.body}</p>
        <p style="margin:0">${summary.links}</p>
      </div>
    </noscript>`
  );

const setMeta = (html, meta) =>
  html
    .replace(/<title>.*?<\/title>/, `<title>${meta.title}</title>`)
    .replace(
      /<meta name="description" content=".*?" \/>/,
      `<meta name="description" content="${meta.description}" />`
    )
    .replace(
      /<meta name="keywords" content=".*?" \/>/,
      `<meta name="keywords" content="${meta.keywords}" />`
    )
    .replace(
      /<meta name="robots" content=".*?" \/>/,
      `<meta name="robots" content="${meta.robots ?? "index, follow, max-image-preview:large"}" />`
    )
    .replace(
      /<link rel="canonical" href=".*?" \/>/,
      `<link rel="canonical" href="${meta.url}" />`
    )
    .replace(
      /<meta property="og:url" content=".*?" \/>/,
      `<meta property="og:url" content="${meta.url}" />`
    )
    .replace(
      /<meta property="og:title" content=".*?" \/>/,
      `<meta property="og:title" content="${meta.title}" />`
    )
    .replace(
      /<meta property="og:description" content=".*?" \/>/,
      `<meta property="og:description" content="${meta.description}" />`
    )
    .replace(
      /<meta name="twitter:url" content=".*?" \/>/,
      `<meta name="twitter:url" content="${meta.url}" />`
    )
    .replace(
      /<meta name="twitter:title" content=".*?" \/>/,
      `<meta name="twitter:title" content="${meta.title}" />`
    )
    .replace(
      /<meta name="twitter:description" content=".*?" \/>/,
      `<meta name="twitter:description" content="${meta.description}" />`
    );

if (existsSync(indexFile)) {
  const indexHtml = readFileSync(indexFile, "utf8");

  writeFileSync(notFoundFile, setMeta(indexHtml, notFoundMeta));

  for (const [route, meta] of Object.entries(routeMeta)) {
    const routeDir = join(distDir, route);
    mkdirSync(routeDir, { recursive: true });
    writeFileSync(
      join(routeDir, "index.html"),
      withSummary(setMeta(indexHtml, meta), summaries[route])
    );
  }

  writeFileSync(indexFile, withSummary(indexHtml, summaries.home));
}

const lastmod = new Date().toISOString();
const sitemapRoutes = [
  { url: "https://kb-visualz.com/", changefreq: "weekly", priority: "1.0" },
  ...Object.values(routeMeta).map((meta) => ({
    url: meta.url,
    changefreq: meta.url.includes("/portfolio/") ? "weekly" : "monthly",
    priority: meta.url.includes("/portfolio/")
      ? "0.9"
      : meta.url.includes("/pricing/")
        ? "0.85"
        : "0.75"
  }))
];

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapRoutes
  .map(
    (route) => `  <url>
    <loc>${route.url}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;

writeFileSync(sitemapFile, sitemapXml);
writeFileSync(
  robotsFile,
  `User-agent: *
Allow: /

Sitemap: https://kb-visualz.com/sitemap.xml
`
);
writeFileSync(nojekyllFile, "");
