# Deploy SumFun Academy

This is a static Vite + React site. After `npm run build`, publish the `dist/` folder.

## Local production check

```bash
npm install
npm run build
npm run preview
```

`npm run build` runs TypeScript first, then writes the static site to `dist/`.

## Point `sumfunacademy.co.za` at the new site

Keep the domain registered as it is now. After the new site is hosted, update DNS so the domain serves this build.

Typical records:

| Type | Name | Value |
| --- | --- | --- |
| CNAME | `www` | the hostname given by the host |
| A / ALIAS / CNAME | `@` | the apex target given by the host |

Then add both `sumfunacademy.co.za` and `www.sumfunacademy.co.za` in the host dashboard, and wait for HTTPS to issue.

If the current site is already on Cloudflare, you can keep Cloudflare as DNS and only change the origin or Pages project.

## Cloudflare Pages

1. Connect this repository.
2. Build command: `npm run build`
3. Output directory: `dist`
4. Node version: 22
5. Add custom domains `sumfunacademy.co.za` and `www.sumfunacademy.co.za`.

## Vercel

1. Import the repository.
2. Framework preset: Vite
3. Build command: `npm run build`
4. Output directory: `dist`
5. Add the custom domain `sumfunacademy.co.za`.

## Netlify

1. New site from Git.
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Add the custom domain `sumfunacademy.co.za`.

A `public/_redirects` file is not required: this is a single-page site served from `/`.

## Grok Build

If you publish from Grok Build, use the Publish card for this project. After it is live, you can still point `sumfunacademy.co.za` at the host you choose for the public academy site.

## After DNS changes

- Open `https://sumfunacademy.co.za` and check the logo, hero graph, lesson player, founder credentials, FAQ and WhatsApp form.
- Share the URL on WhatsApp and confirm the preview image, title and description.
- Confirm `https://sumfunacademy.co.za/robots.txt` and `https://sumfunacademy.co.za/sitemap.xml`.
