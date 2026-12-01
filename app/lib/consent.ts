// Slapukų sutikimo būsena ir Meta Pixel įkėlimas.
// Meta Pixel įkeliamas TIK lankytojui aiškiai sutikus (BDAR, Elektroninių ryšių įst. 61 str.).

export type Consent = 'granted' | 'denied'

export const CONSENT_STORAGE_KEY = 'slapuku-sutikimas-v1'
export const CONSENT_CHANGE_EVENT = 'slapuku-sutikimas-pakeistas'
export const CONSENT_OPEN_EVENT = 'slapuku-nustatymai-atidaryti'

// Pixel ID nėra slaptas – jis matomas kiekvieno puslapio kode. Galima perrašyti per aplinkos kintamąjį.
export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? '1869700543732090'

type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void
  queue: unknown[]
  push: Fbq
  loaded: boolean
  version: string
}

declare global {
  interface Window {
    fbq?: Fbq
    _fbq?: Fbq
  }
}

export function readConsent(): Consent | null {
  try {
    const value = window.localStorage.getItem(CONSENT_STORAGE_KEY)
    return value === 'granted' || value === 'denied' ? value : null
  } catch {
    return null
  }
}

export function writeConsent(consent: Consent): void {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, consent)
  } catch {
    // Saugykla nepasiekiama (pvz., privatus režimas) – sutikimas galioja tik šiam apsilankymui.
  }
  window.dispatchEvent(new CustomEvent<Consent>(CONSENT_CHANGE_EVENT, { detail: consent }))
}

export function openConsentSettings(): void {
  window.dispatchEvent(new Event(CONSENT_OPEN_EVENT))
}

// Oficialaus Meta Pixel fragmento atitikmuo be eval/inline skripto.
export function loadMetaPixel(): void {
  if (!META_PIXEL_ID || window.fbq) return

  const fbq = function (...args: unknown[]) {
    if (fbq.callMethod) fbq.callMethod(...args)
    else fbq.queue.push(args)
  } as Fbq
  fbq.push = fbq
  fbq.loaded = true
  fbq.version = '2.0'
  fbq.queue = []
  window.fbq = fbq
  window._fbq = fbq

  const script = document.createElement('script')
  script.async = true
  script.src = 'https://connect.facebook.net/en_US/fbevents.js'
  document.head.appendChild(script)

  fbq('consent', 'grant')
  fbq('init', META_PIXEL_ID)
}

export function revokeMetaPixel(): void {
  window.fbq?.('consent', 'revoke')
}

export function grantMetaPixel(): void {
  if (window.fbq) window.fbq('consent', 'grant')
  else loadMetaPixel()
}

export function trackMeta(event: string, params?: Record<string, unknown>): void {
  if (readConsent() !== 'granted' || !window.fbq) return
  if (params) window.fbq('track', event, params)
  else window.fbq('track', event)
}
