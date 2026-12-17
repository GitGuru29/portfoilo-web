// Run after vite build. These checks read the same HTML that link scrapers see.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { projects, projectPath } from '../src/data/portfolio.js';
import { tours } from '../src/data/tours.js';

const site = 'https://silunadangalla.vercel.app';
const sitemap = readFileSync('dist/sitemap.xml', 'utf8');
const images = new Set();
const pages = [{ id: 'home', path: '/', title: 'Software Engineer' },
    ...projects.map(project => ({ ...project, path: projectPath(project) }))];

for (const page of pages) {
    const html = readFileSync('dist' + page.path + 'index.html', 'utf8');
    const url = site + page.path;
    const image = '/share/' + page.id + '.jpg';
    assert.ok(sitemap.includes('<loc>' + url + '</loc>'), 'Missing sitemap entry for ' + url);
    assert.ok(html.includes('rel="canonical" href="' + url + '"'), 'Incorrect canonical for ' + url);
    assert.ok(html.includes('property="og:url" content="' + url + '"'), 'Incorrect sharing URL for ' + url);
    for (const name of ['og:image', 'twitter:image']) {
        assert.ok(html.includes('"' + name + '" content="' + site + image + '"'), name + ' for ' + url);
    }
    assert.ok(existsSync('dist' + image), 'Missing ' + image);
    images.add(image);
    const data = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    if (page.id === 'home') {
        assert.equal(data['@graph'][0].jobTitle, page.title);
    } else {
        assert.equal(data.name, page.title);
        assert.equal(data.url, url);
        assert.ok(html.includes('id="architecture"'), 'Missing diagram for ' + url);
        if (tours[page.id]) assert.ok(html.includes('id="walkthrough"'), 'Missing tour for ' + url);
    }
    for (const [, target] of html.matchAll(/(?:href|src|poster)="(\/[^"]*)"/g)) {
        const file = target.split(/[?#]/)[0];
        assert.ok(existsSync('dist' + file + (file.endsWith('/') ? 'index.html' : '')), url + ' links to missing ' + file);
    }
    for (const shot of page.images || []) {
        for (const candidate of shot.srcSet.split(', ')) {
            assert.ok(existsSync('dist' + candidate.split(' ')[0]), 'Missing image size ' + candidate);
        }
    }
}
assert.equal(pages.length, images.size);
assert.equal(pages.length, (sitemap.match(/<loc>/g) || []).length);
console.log('Verified metadata, sitemap, sharing images and local references for ' + pages.length + ' pages.');
