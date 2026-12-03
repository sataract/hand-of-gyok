import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '')
  const domain = env.RAILWAY_PUBLIC_DOMAIN || env.VERCEL_PROJECT_PRODUCTION_URL || env.VERCEL_URL
  const siteUrl = env.VITE_SITE_URL || (domain && 'https://' + domain) || 'https://hand-of-gyok-production.up.railway.app'
  const origin = new URL(siteUrl).origin

  return {
    plugins: [{
      name: 'share-meta',
      transformIndexHtml(html) {
        return html.split('__SITE_ORIGIN__').join(origin)
      }
    }]
  }
})
