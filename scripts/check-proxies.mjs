// Checks that every app proxied by netlify.toml answers at its Netlify origin,
// so a typo'd site name or a deleted site fails CI instead of breaking the live path.
import { readFile } from 'node:fs/promises'

const toml = await readFile(new URL('../netlify.toml', import.meta.url), 'utf8')

const rules = toml
    .split('[[redirects]]')
    .slice(1)
    .map((block) => ({
        from: block.match(/^from\s*=\s*"([^"]+)"/m)?.[1],
        to: block.match(/^to\s*=\s*"([^"]+)"/m)?.[1],
    }))

// Only app rules (/<app>/* to a *.netlify.app site) have a page at their root;
// the CDN and API rules serve specific paths only, so their root is a 404.
const apps = rules.filter(
    ({ from, to }) =>
        /^\/[^/]+\/\*$/.test(from ?? '') &&
        /^https:\/\/[^/]+\.netlify\.app\//.test(to ?? ''),
)

if (apps.length === 0) {
    console.error('No app proxy rules found in netlify.toml')
    process.exit(1)
}

const results = await Promise.all(
    apps.map(async ({ from, to }) => {
        const url = to.replace(/:splat$/, '')
        try {
            const res = await fetch(url, {
                redirect: 'follow',
                signal: AbortSignal.timeout(15000),
            })
            return { from, url, status: res.status, ok: res.ok }
        } catch (err) {
            return { from, url, status: err.name, ok: false }
        }
    }),
)

for (const { from, url, status, ok } of results) {
    console.log(`${ok ? 'ok  ' : 'FAIL'} ${status} ${from} -> ${url}`)
}

const failed = results.filter((r) => !r.ok)
if (failed.length > 0) {
    console.error(`\n${failed.length} of ${results.length} proxy targets failed`)
    process.exit(1)
}
console.log(`\nAll ${results.length} proxy targets answered`)
