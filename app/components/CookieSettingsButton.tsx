'use client'

import { openConsentSettings } from '../lib/consent'

export default function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={openConsentSettings}
      style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)', background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
    >
      Slapukų nustatymai
    </button>
  )
}
