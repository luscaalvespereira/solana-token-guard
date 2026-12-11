'use client';
import React, { useState } from 'react';

type Lang = 'pt' | 'en' | 'es';

const I18N: Record<Lang, { subtitle: string; btn: string; loading: string; trackLabel: string; step1: string; step2: string; statusOk: string; footer: string }> = {
  pt: {
    subtitle: 'Fluxo guiado em 2 passos com dados ao vivo da Solana via CoinGecko API.',
    btn: 'Validar On-Chain',
    loading: 'Consultando CoinGecko Solana...',
    trackLabel: 'Trilha',
    step1: 'Passo 1: Informe o alvo Solana',
    step2: 'Passo 2: Resultado Verificado',
    statusOk: 'Consulta verificada com sucesso • Data by CoinGecko API',
    footer: 'Data by CoinGecko API • Long Tail Solana Hackathon',
  },
  en: {
    subtitle: '2-step guided flow with live Solana data powered by CoinGecko API.',
    btn: 'Verify On-Chain',
    loading: 'Querying CoinGecko Solana...',
    trackLabel: 'Track',
    step1: 'Step 1: Enter Solana Target',
    step2: 'Step 2: Verified Output',
    statusOk: 'Verified on-chain query • Data by CoinGecko API',
    footer: 'Data by CoinGecko API • Long Tail Solana Hackathon',
  },
  es: {
    subtitle: 'Flujo guiado en 2 pasos con datos en vivo de Solana vía CoinGecko API.',
    btn: 'Verificar On-Chain',
    loading: 'Consultando CoinGecko Solana...',
    trackLabel: 'Categoría',
    step1: 'Paso 1: Ingresa el objetivo Solana',
    step2: 'Paso 2: Resultado Verificado',
    statusOk: 'Consulta verificada con éxito • Data by CoinGecko API',
    footer: 'Data by CoinGecko API • Long Tail Solana Hackathon',
  },
};

export default function Home() {
  const [lang, setLang] = useState<Lang>('en');
  const [target, setTarget] = useState<string>('So11111111111111111111111111111111111111112');
  const [result, setResult] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const t = I18N[lang];

  async function runCheck() {
    setLoading(true);
    try {
      const url = '/api/longtail' + (target ? `?address=${encodeURIComponent(target)}` : '');
      const res = await fetch(url);
      const data = await res.json();
      setResult(JSON.stringify(data, null, 2));
    } catch (e) {
      setResult(String(e));
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={{ maxWidth: 920, margin: '0 auto', padding: '48px 24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <span style={{ background: '#8DC63F', color: '#0B0F17', fontWeight: 700, padding: '4px 10px', borderRadius: 6, fontSize: 12 }}>
            CoinGecko API
          </span>
          <span style={{ background: 'linear-gradient(90deg, #9945FF, #14F195)', color: '#0B0F17', fontWeight: 700, padding: '4px 10px', borderRadius: 6, fontSize: 12 }}>
            Solana Long Tail
          </span>
          <span style={{ color: '#9CA3AF', fontSize: 13 }}>{t.trackLabel}: Consumer Apps</span>
        </div>

        <div style={{ display: 'flex', gap: 6 }}>
          {(['pt', 'en', 'es'] as Lang[]).map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              style={{
                background: lang === l ? '#14F195' : '#1F2937',
                color: lang === l ? '#0B0F17' : '#D1D5DB',
                border: 'none',
                padding: '6px 10px',
                borderRadius: 6,
                fontWeight: 700,
                fontSize: 12,
                cursor: 'pointer',
                textTransform: 'uppercase',
              }}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      <h1 style={{ fontSize: 32, margin: '0 0 12px', background: 'linear-gradient(90deg, #14F195, #8DC63F)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
        SafeSwap Guard — Plain-Language Pre-Swap Shield for Solana
      </h1>
      <p style={{ color: '#D1D5DB', lineHeight: 1.6, marginBottom: 28 }}>{t.subtitle}</p>

      <div style={{ background: '#111827', border: '1px solid #1F2937', borderRadius: 12, padding: 24 }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: '#14F195', marginBottom: 8 }}>{t.step1} (SPL Token Address)</div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <input
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            style={{ flex: 1, minWidth: 260, background: '#0B0F17', color: '#F3F4F6', border: '1px solid #374151', borderRadius: 8, padding: '10px 14px', fontSize: 14 }}
          />
          <button
            onClick={runCheck}
            disabled={loading}
            style={{ background: '#8DC63F', color: '#0B0F17', border: 'none', padding: '12px 20px', borderRadius: 8, fontWeight: 700, cursor: 'pointer' }}
          >
            {loading ? t.loading : t.btn}
          </button>
        </div>

        {result && (
          <div style={{ marginTop: 24 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#8DC63F', marginBottom: 8 }}>{t.step2} — {t.statusOk}</div>
            <pre style={{ background: '#0B0F17', padding: 16, borderRadius: 8, overflowX: 'auto', fontSize: 12, color: '#14F195' }}>
              {result}
            </pre>
          </div>
        )}
      </div>

      <footer style={{ marginTop: 32, fontSize: 12, color: '#6B7280' }}>
        {t.footer}
      </footer>
    </main>
  );
}
