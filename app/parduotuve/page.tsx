import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import Nav from '../components/Nav'
import Footer from '../components/Footer'
import ProductLink from '../components/ProductLink'

export const metadata: Metadata = pageMetadata({
  title: 'Parduotuvė',
  description: 'Skaitmeniniai produktai statyboms: atliktų darbų aktų F-2, F-3 programa rangovams, el. knyga „Kaip pasistatyti namą nuo A iki Z", statybų sąmatų kalkuliatorius.',
  path: '/parduotuve',
})

export default function Parduotuve() {
  return (
    <main>
      <style>{`
        .product-card { display: grid; grid-template-columns: 280px 1fr; }
        .section-pad { padding: 64px 32px; }
        @media (max-width: 860px) {
          .product-card { grid-template-columns: 1fr; }
          .section-pad { padding: 40px 20px !important; }
        }
      `}</style>

      <Nav />

      <section className="section-pad" style={{ background: '#1C3A2F', textAlign: 'center' }}>
        <h1 style={{ fontSize: '40px', fontWeight: 600, color: '#fff', marginBottom: '16px' }}>Parduotuvė</h1>
        <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.65)', maxWidth: '560px', margin: '0 auto', lineHeight: 1.7 }}>
          Skaitmeniniai produktai rangovams, statybų užsakovams ir savarankiškiems statytojams.
        </p>
      </section>

      <section className="section-pad" style={{ background: '#F5F2ED' }}>
        <div style={{ maxWidth: '680px', margin: '0 auto' }}>
          <div id="aktavimas" className="product-card" style={{ background: '#fff', border: '0.5px solid rgba(0,0,0,0.08)', borderRadius: '16px', overflow: 'hidden', marginBottom: '24px' }}>
            <div style={{ background: '#1C3A2F', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '32px', gap: '10px', textAlign: 'center' }}>
              <div style={{ fontSize: '40px', fontWeight: 700, color: '#E8A020', letterSpacing: '1px' }}>F-2 · F-3</div>
              <div style={{ fontSize: '14px', color: 'rgba(255,255,255,0.75)' }}>+ sąskaita faktūra</div>
              <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)', marginTop: '8px' }}>Excel failas, paruoštas spausdinti</div>
            </div>
            <div style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <div style={{ display: 'inline-block', background: 'rgba(28,58,47,0.08)', borderRadius: '20px', padding: '4px 14px', fontSize: '11px', color: '#1C3A2F', fontWeight: 500, marginBottom: '12px' }}>Internetinė programa rangovams</div>
                <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#1A1A1A', lineHeight: 1.3, marginBottom: '10px' }}>Atliktų darbų aktavimas</h2>
                <p style={{ fontSize: '13px', color: '#666', lineHeight: 1.7 }}>
                  Atliktų darbų aktas F-2, pažyma F-3 ir sąskaita faktūra per kelias minutes. Įkelkite sąmatą, nufotografuokite darbų lapą arba įveskite atliktus kiekius – ankstesnius aktus ir likučius programa skaičiuoja pati.
                </p>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
                {[
                  'Sąmata iš Excel, CSV ar PDF arba įvesta ranka',
                  'Ranka surašytų darbų lapo nuotrauka atpažįstama automatiškai',
                  'Ankstesni aktai ir likučiai skaičiuojami automatiškai',
                  'Papildomi darbai tame pačiame akte',
                  'PVM mokėtojams, atvirkštiniam PVM ir ne PVM mokėtojams',
                ].map((f, i) => (
                  <div key={i} style={{ display: 'flex', gap: '8px', fontSize: '12px', color: '#444' }}>
                    <span style={{ color: '#1C3A2F', flexShrink: 0, fontWeight: 600 }}>✓</span>{f}
                  </div>
                ))}
              </div>
              <div style={{ borderTop: '0.5px solid rgba(0,0,0,0.08)', paddingTop: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto', flexWrap: 'wrap', gap: '12px' }}>
                <div>
                  <div style={{ fontSize: '28px', fontWeight: 700, color: '#1C3A2F' }}>6.99 € <span style={{ fontSize: '14px', fontWeight: 500, color: '#666' }}>/ aktas</span></div>
                  <div style={{ fontSize: '11px', color: '#999', marginTop: '2px' }}>Be prenumeratos. Registracija ir sąmatos įkėlimas – nemokamai</div>
                </div>
                <ProductLink produktas="aktavimas" href="https://aktavimas.statybukonsultantai.lt" target="_blank" rel="noopener noreferrer" style={{ background: '#E8A020', color: '#1C3A2F', padding: '12px 20px', borderRadius: '8px', fontSize: '13px', fontWeight: 600, textDecoration: 'none', display: 'inline-block' }}>
                  Pradėti →
                </ProductLink>
              </div>
            </div>
          </div>

          <div className="product-card" style={{ background: '#fff', border: '0.5px solid rgba(0,0,0,0.08)', borderRadius: '16px', overflow: 'hidden' }}>
            <div style={{ background: '#1a1a1a', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '32px' }}>
              <img src="/knyga-2026.png" alt="El. knyga „Kaip pasistatyti namą nuo A iki Z“, 2026 m. laida" style={{ width: '100%', maxWidth: '220px', height: 'auto', borderRadius: '4px', boxShadow: '0 8px 32px rgba(0,0,0,0.4)' }} />
            </div>
            <div style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <div style={{ display: 'inline-block', background: 'rgba(28,58,47,0.08)', borderRadius: '20px', padding: '4px 14px', fontSize: '11px', color: '#1C3A2F', fontWeight: 500, marginBottom: '12px' }}>El. knyga · PDF · 2026 m. laida</div>
                <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#1A1A1A', lineHeight: 1.3, marginBottom: '10px' }}>Kaip pasistatyti namą nuo A iki Z</h2>
                <p style={{ fontSize: '13px', color: '#666', lineHeight: 1.7 }}>
                  Praktinis vadovas individualaus namo statytojui: sklypas, projektavimas ir leidimai, statybos eiga etapais, pridavimas ir garantinis laikotarpis. 119 psl., 12 schemų ir mazgų brėžinių, 4 redaguojami dokumentų šablonai.
                </p>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
                {[
                  'Statybos eiga etapais: ką tikrinti ir rekomenduojami kokybės kriterijai',
                  'Rangovo pasirinkimas, sutartys ir darbų dokumentavimas',
                  'Pridavimas: deklaracija, dokumentai, sandarumo testas',
                  '25 dažniausios klaidos pagal etapus ir kaip jų išvengti',
                  'Šablonai: rangos sutartis, darbų aktai, defektų žurnalas, grafikas',
                ].map((f, i) => (
                  <div key={i} style={{ display: 'flex', gap: '8px', fontSize: '12px', color: '#444' }}>
                    <span style={{ color: '#1C3A2F', flexShrink: 0, fontWeight: 600 }}>✓</span>{f}
                  </div>
                ))}
              </div>
              <div style={{ borderTop: '0.5px solid rgba(0,0,0,0.08)', paddingTop: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto', flexWrap: 'wrap', gap: '12px' }}>
                <div>
                  <div style={{ fontSize: '28px', fontWeight: 700, color: '#1C3A2F' }}>14.99 €</div>
                  <div style={{ fontSize: '11px', color: '#999', marginTop: '2px' }}>Atsisiuntimas iškart po apmokėjimo</div>
                </div>
                <ProductLink produktas="knyga" href="https://payhip.com/b/Kium5" target="_blank" rel="noopener noreferrer" style={{ background: '#E8A020', color: '#1C3A2F', padding: '12px 20px', borderRadius: '8px', fontSize: '13px', fontWeight: 600, textDecoration: 'none', display: 'inline-block' }}>
                  Įsigyti dabar →
                </ProductLink>
              </div>
            </div>
          </div>

          <div style={{ marginTop: '24px', background: '#1C3A2F', borderRadius: '12px', padding: '20px 24px', display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <div style={{ fontSize: '32px', flexShrink: 0 }}>🧮</div>
            <div style={{ flex: 1, minWidth: '200px' }}>
              <div style={{ fontSize: '14px', fontWeight: 600, color: '#fff', marginBottom: '4px' }}>Statybų sąmatų kalkuliatorius</div>
              <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.5 }}>Suveskite namo parametrus ir gaukite detalią sąmatą PDF formatu.</div>
            </div>
            <ProductLink produktas="prosamata" href="https://prosamata.lt" target="_blank" rel="noopener noreferrer" style={{ background: 'rgba(232,160,32,0.15)', color: '#E8A020', border: '0.5px solid rgba(232,160,32,0.3)', padding: '10px 18px', borderRadius: '7px', fontSize: '13px', fontWeight: 600, textDecoration: 'none', whiteSpace: 'nowrap' }}>
              Išbandyti →
            </ProductLink>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}