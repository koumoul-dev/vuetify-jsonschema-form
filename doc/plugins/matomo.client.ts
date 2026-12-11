// Audience measurement of the published documentation, without cookies nor personal data.
// Only on the published site: local builds, previews and the sites of forks are not tracked.
const trackerBase = 'https://stats.koumoul.com/'
const siteId = '16'
const host = 'koumoul-dev.github.io'

export default defineNuxtPlugin(() => {
  if (window.location.hostname !== host) return
  // matomo.js replaces the queue with its tracker once loaded: always read it from window
  const w = window as unknown as { _paq?: { push: (args: unknown[]) => void } }
  const paq = (...args: unknown[]) => (w._paq ??= []).push(args)
  paq('disableCookies')
  paq('setTrackerUrl', trackerBase + 'matomo.php')
  paq('setSiteId', siteId)
  paq('enableLinkTracking')

  const script = document.createElement('script')
  script.async = true
  script.src = trackerBase + 'matomo.js'
  document.head.appendChild(script)

  // a single page application: one page view per route, including the first one
  let previous: string | undefined
  useRouter().afterEach(() => {
    nextTick(() => {
      const url = window.location.href
      if (url === previous) return
      if (previous) paq('setReferrerUrl', previous)
      paq('setCustomUrl', url)
      paq('setDocumentTitle', document.title)
      paq('trackPageView')
      previous = url
    })
  })
})
