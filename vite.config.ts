import { defineConfig, loadEnv } from 'vite'
export default defineConfig(({mode}) => {
  const env = loadEnv(mode,'.','')
  const host = env.VITE_SITE_URL || (env.VERCEL_PROJECT_PRODUCTION_URL && 'https://' + env.VERCEL_PROJECT_PRODUCTION_URL) || (env.VERCEL_URL && 'https://' + env.VERCEL_URL)
  return {plugins:[{name:'share-meta',transformIndexHtml(html){
    const base = host ? new URL(host).origin : ''
    return html.split('__SHARE_IMAGE__').join(base + '/share.png').replace('<!--canonical-->',base ? '<meta property="og:url" content="'+base+'/">' : '')
  }}]}
})
