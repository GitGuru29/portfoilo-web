# Portfolio audit • 17 December 2026

## Mobile lab results

Lighthouse 13.9.0 ran in headless Chrome with simulated mobile throttling at 412 × 823. Each row is a single load. Use the two local homepage rows for the closest comparison. The public deployment was still serving the earlier version when checked.

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | Transfer |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| [Public homepage](https://silunadangalla.vercel.app/) | 99 | 96 | 100 | 100 | 1.7 s | 0.004 | 712 KiB |
| Local homepage before changes | 96 | 96 | 100 | 100 | 0.9 s | 0.117 | 709 KiB |
| Local homepage after changes | 100 | 100 | 100 | 100 | 1.2 s | 0.002 | 442 KiB |
| Local ArchTitan case study | 98 | 100 | 100 | 100 | 2.3 s | 0 | 546 KiB |
| Local TitanShare case study | 98 | 100 | 100 | 100 | 2.3 s | 0 | 339 KiB |

Responsive previews and a smaller stylesheet reduced homepage transfer by 267 KiB. Reserving space for the maintenance notice before paint reduced cumulative layout shift (CLS). Largest contentful paint (LCP) varied across runs. The two project pages preload their walkthrough posters. Lighthouse still flagged unused CSS and JavaScript, render-blocking resources and image sizing opportunities.

## Coverage

- Chrome checked the homepage, project archive, notes, demos, form and all 15 case studies. The final axe scan reported zero violations in the tested states. Automated scans cover only part of accessibility. The next manual checks should include VoiceOver and TalkBack.
- The browser checked 104 distinct internal URLs including anchors and media. All resolved. Of 22 external links, 21 returned HTTP 200. LinkedIn returned HTTP 999 to the automated request. Its [profile link](https://www.linkedin.com/in/siluna-dangalla-0744a02b1/) remains unverified.
- The EmailJS requests were intercepted. Tests verified validation, service and project context, consent text, successful submission, error handling and draft retention. A failed submission produced no success event. A real inbox delivery still needs verification.
- The analytics tests intercepted the provider script and inspected the event queue. The browser checked project, demo, walkthrough, architecture, résumé, contact and outbound link events. The tests also checked URL sanitization, exclusion of message content and Global Privacy Control.

Run `npm run check` to build and verify the sitemap, canonical URLs, structured data, social images, diagrams, tours and local file references. For a fresh mobile audit, run `npm run preview` and use Lighthouse in Chrome on the preview URL.

## Published evidence

The project cards report measurements of their linked websites. Three cold mobile Lighthouse loads per site produced these samples on 17 December 2026. The pages show the median for each metric.

| Site | LCP samples in ms | Total blocking time samples in ms |
| --- | --- | --- |
| [ArchTitan website](https://www.archtitan.tech/) | 930, 915.578, 927.008 | 39, 9, 16 |
| [AeroLang website](https://aero-lang-web.vercel.app/) | 1348.092, 1349.01, 1347.794 | 21, 17, 17.5 |

GitHub's [NeonMonitor release API](https://api.github.com/repos/GitGuru29/NeonMonitor/releases/tags/v1.0.0) showed six Linux archive downloads and one Debian package download. These are dated download counts. Unique or active user totals were unavailable.

The [approved recommendation](https://github.com/GitGuru29/portfoilo-web/issues/3) is from a project co-supervisor. The site identifies the relationship. Feedback sent through the form stays private until reviewed. Only publish a new quote with the author's permission and accurate attribution.

## Deployment checks

- Confirm [Web Analytics is enabled in the Vercel project](https://vercel.com/docs/analytics/quickstart). Verify page views after deployment. [Custom events](https://vercel.com/docs/analytics/custom-events) require Pro or Enterprise. No paid plan was activated.
- A résumé download event measures a click. An inquiry success event means EmailJS accepted a request. Neither proves the recipient received the file or email.
- The inquiry form reuses the existing EmailJS browser service and template. The template receives name, reply address, subject and message. The SDK loads on submission. Test a delivery with permission before relying on the form for new leads.
