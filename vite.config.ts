import { execSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The footer shows the commit the site was built from.
// Cloudflare Workers Builds sets WORKERS_CI_COMMIT_SHA during its builds; locally, ask git.
function git(args: string): string | undefined {
  try {
    return execSync(`git ${args}`, { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim() || undefined
  } catch {
    return undefined
  }
}

const commit = process.env.WORKERS_CI_COMMIT_SHA ?? git('rev-parse HEAD') ?? ''
const commitDate = git(`log -1 --format=%cs ${commit}`) ?? new Date().toISOString().slice(0, 10)

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    __BUILD_COMMIT__: JSON.stringify(commit),
    __BUILD_DATE__: JSON.stringify(commitDate),
  },
  build: {
    // One HTML entry per page: the portfolio, the plain-HTML "How this site runs" sheet, and the 404 page.
    rolldownOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        howThisSiteRuns: fileURLToPath(new URL('./how-this-site-runs/index.html', import.meta.url)),
        notFound: fileURLToPath(new URL('./404.html', import.meta.url)),
      },
    },
  },
})
