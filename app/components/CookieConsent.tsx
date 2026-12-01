'use client'

import { useEffect, useState, useSyncExternalStore } from 'react'
import { usePathname } from 'next/navigation'
import {
  CONSENT_CHANGE_EVENT,
  CONSENT_OPEN_EVENT,
  type Consent,
  grantMetaPixel,
  loadMetaPixel,
  readConsent,
  revokeMetaPixel,
  trackMeta,
  writeConsent,
} from '../lib/consent'

const buttonBase: React.CSSProperties = {
  padding: '10px 18px',
  borderRadius: '8px',
  fontSize: '13px',
  fontWeight: 600,
  cursor: 'pointer',
  border: '1px solid #E8A020',
}

function subscribe(onChange: () => void) {
  window.addEventListener(CONSENT_CHANGE_EVENT, onChange)
  window.addEventListener('storage', onChange)
  return () => {
    window.removeEventListener(CONSENT_CHANGE_EVENT, onChange)
    window.removeEventListener('storage', onChange)
  }
}

// Serveryje sutikimas nežinomas – juosta nerodoma, kol neperskaityta naršyklės saugykla.
const getServerSnapshot = (): Consent | null | undefined => undefined

export default function CookieConsent() {
  const pathname = usePathname()
  const consent = useSyncExternalStore<Consent | null | undefined>(subscribe, readConsent, getServerSnapshot)
  const [settingsOpen, setSettingsOpen] = useState(false)

  useEffect(() => {
    const onOpen = () => setSettingsOpen(true)
    window.addEventListener(CONSENT_OPEN_EVENT, onOpen)
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, onOpen)
  }, [])

  useEffect(() => {
    if (consent === 'granted') loadMetaPixel()
  }, [consent])

  // PageView kiekvienam puslapiui (taip pat ir naršant be pilno perkrovimo).
  useEffect(() => {
    if (consent === 'granted') trackMeta('PageView')
  }, [consent, pathname])

  function choose(value: Consent) {
    writeConsent(value)
    if (value === 'granted') grantMetaPixel()
    else revokeMetaPixel()
    setSettingsOpen(false)
  }

  if (consent === undefined) return null
  if (consent !== null && !settingsOpen) return null

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Slapukų sutikimas"
      style={{
        position: 'fixed',
        left: '16px',
        right: '16px',
        bottom: '16px',
        zIndex: 1000,
        maxWidth: '720px',
        margin: '0 auto',
        background: '#152d22',
        color: '#fff',
        borderRadius: '12px',
        padding: '20px',
        boxShadow: '0 8px 32px rgba(0,0,0,0.25)',
      }}
    >
      <p style={{ fontSize: '14px', lineHeight: 1.6, margin: '0 0 16px' }}>
        Būtinieji slapukai reikalingi svetainės veikimui. Jums sutikus, naudosime ir Meta (Facebook) slapukus
        reklamos rezultatams matuoti ir reklamai rodyti. Sutikimą galite bet kada pakeisti puslapio apačioje
        („Slapukų nustatymai“). Daugiau – <a href="/privatumo-politika" style={{ color: '#E8A020' }}>privatumo politikoje</a>.
      </p>
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
        <button type="button" onClick={() => choose('granted')} style={{ ...buttonBase, background: '#E8A020', color: '#1C3A2F' }}>
          Sutinku
        </button>
        <button type="button" onClick={() => choose('denied')} style={{ ...buttonBase, background: 'transparent', color: '#E8A020' }}>
          Nesutinku
        </button>
      </div>
    </div>
  )
}
