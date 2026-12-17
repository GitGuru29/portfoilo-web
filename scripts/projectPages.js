import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import ProjectPage from '../src/pages/ProjectPage.jsx';
import { tours } from '../src/data/tours.js';
import { projects, projectPath } from '../src/data/portfolio.js';

const site = 'https://silunadangalla.vercel.app';
const escapeHTML = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
const pages = projects.map(project => site + projectPath(project));
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[site + '/', ...pages].map(url => '  <url><loc>' + url + '</loc></url>').join('\n')}
</urlset>\n`;

function projectHtml(template, project) {
    const url = site + projectPath(project);
    const title = escapeHTML(project.title + ' — Siluna Dangalla');
    const description = escapeHTML(project.subtitle);
    const image = site + '/share/' + project.id + '.jpg';
    const data = {
        '@context': 'https://schema.org', '@type': 'SoftwareSourceCode',
        name: project.title, description: project.description, url, image,
        codeRepository: project.repos.map(([, repo]) => 'https://github.com/GitGuru29/' + repo),
        author: { '@type': 'Person', name: 'Siluna Nusal Dangalla', url: site + '/' },
    };
    const content = renderToStaticMarkup(createElement(ProjectPage, { project }));
    if (tours[project.id]) {
        const preload = '<link rel="preload" as="image" fetchpriority="high" href="/tours/' + project.id + '.webp">';
        template = template.replace('</head>', preload + '\n  </head>');
    }
    return template
        .replace(/<title>.*?<\/title>/, '<title>' + title + '</title>')
        .replace(/(<meta (?:name|property)="(?:description|og:description|twitter:description)" content=")[^"]*/g, '$1' + description)
        .replace(/(<meta (?:name|property)="(?:og:title|twitter:title)" content=")[^"]*/g, '$1' + title)
        .replace(/(<meta (?:name|property)="(?:og:image|twitter:image)" content=")[^"]*/g, '$1' + image)
        .replace(/(<meta (?:name|property)="(?:og:image:alt|twitter:image:alt)" content=")[^"]*/g, '$1' + title)
        .replace(/(<meta property="og:url" content="|<link rel="canonical" href=")[^"]*/g, '$1' + url)
        .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, () =>
            '<script type="application/ld+json">' + JSON.stringify(data).replaceAll('<', '\\u003c') + '</script>')
        .replace('<div id="root"></div>', () => '<div id="root"><div class="portfolio">' + content + '</div></div>');
}

// Emit actual HTML at each URL so direct visits, link previews and static hosts work without rewrites.
export function projectPages() {
    return {
        name: 'portfolio-project-pages',
        enforce: 'post',
        configureServer(server) {
            server.middlewares.use('/sitemap.xml', (_req, res) => {
                res.setHeader('Content-Type', 'application/xml');
                res.end(sitemap);
            });
        },
        transformIndexHtml(html, ctx) {
            const project = projects.find(p => projectPath(p) === ctx.originalUrl?.split(/[?#]/)[0]);
            return project ? projectHtml(html, project) : html;
        },
        generateBundle(_options, bundle) {
            const template = bundle['index.html'].source;
            for (const project of projects) {
                this.emitFile({ type:'asset', fileName: projectPath(project).slice(1) + 'index.html', source:projectHtml(template, project) });
            }
            this.emitFile({type:'asset', fileName:'sitemap.xml', source:sitemap});
        },
    };
}
