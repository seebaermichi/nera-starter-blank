import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, inject, it } from 'vitest'
import { expectCleanBuild, readPublic, STRICT_VALIDATE } from '@nera-static/test-utils'

const ROOT = path.resolve(import.meta.dirname, '..')

// Scaffolded by test/global-setup.js.
const { site, siteDe } = inject('sites')

const PAGES = ['index.html', 'imprint.html', 'privacy.html']

const read = (dir, file) => fs.readFileSync(path.join(dir, file), 'utf-8')

describe('nera new --starter <this repo>', () => {
    it('scaffolds a site that builds, checks and validates clean', async () => {
        await expectCleanBuild(site)
        for (const page of PAGES) expect(readPublic(site, page)).toContain('<main id="main">')

        const html = readPublic(site, 'index.html')
        expect(html).toContain('<a class="skip-link" href="#main">Skip to content</a>')
        expect(html).toContain('<a href="/imprint.html">Imprint</a>')
        expect(html).toContain('<a href="/privacy.html">Privacy</a>')
        expect(html).not.toMatch(/<script|<link[^>]+stylesheet/)
    })

    it('stays clean with every output rule at error', async () => {
        fs.writeFileSync(path.join(site, 'config/validate.yaml'), STRICT_VALIDATE)
        await expectCleanBuild(site)
    })

    it('keeps the site\'s own package.json and dependencies', () => {
        const pkg = JSON.parse(read(site, 'package.json'))
        expect(pkg.name).toBe('site')
        expect(Object.keys(pkg.dependencies)).toEqual(['@nera-static/nera'])
    })

    it('copies only the starter folders into the site', () => {
        for (const file of [
            'README.md', 'CHANGELOG.md', 'LICENSE', 'eslint.config.js', 'vitest.config.js',
            'package-lock.json', 'test', '.github', '.husky', '.editorconfig', 'plans',
        ]) {
            expect(fs.existsSync(path.join(site, file)), file).toBe(false)
        }
        for (const file of [
            'pages/index.md', 'pages/imprint.md', 'pages/privacy.md',
            'theme/views/layouts/layout.pug', 'theme/views/pages/default.pug',
        ]) {
            expect(read(site, file)).toBe(read(ROOT, file))
        }
    })

    it('applies --name and --lang and still builds clean', async () => {
        const app = read(siteDe, 'config/app.yaml')
        expect(app).toMatch(/^name: "Brot & Zeit"$/m)
        expect(app).toMatch(/^lang: de$/m)
        expect(app).toMatch(/^ {2}de:\n(?: {4}.+\n)*? {4}imprint: Imprint$/m)
        expect(app).not.toMatch(/^theme:/m)

        await expectCleanBuild(siteDe)
        const html = readPublic(siteDe, 'index.html')
        expect(html).toContain('<html lang="de">')
        expect(html).toContain('<title>Home | Brot &amp; Zeit</title>')
    })
})
