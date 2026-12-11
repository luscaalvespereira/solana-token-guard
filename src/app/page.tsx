'use client';
import React, { useState } from 'react';

type Lang = 'pt' | 'en' | 'es';

const I18N: Record<Lang, { subtitle: string; btn: string; loading: string; trackLabel: string; footer: string }> = {
  pt: {
    subtitle: 'Demo funcional para o Long Tail — CoinGecko API × Superteam Solana Hackathon.',
    btn: 'Executar Consulta On-Chain',
    loading: 'Consultando CoinGecko Solana...',
    trackLabel: 'Trilha',
    footer: 'Data by CoinGecko API • Desenvolvido para Superteam × CoinGecko Long Tail Hackathon',
  },
  en: {
    subtitle: 'Live functional demo for the Long Tail — CoinGecko API × Superteam Solana Hackathon.',
    btn: 'Run On-Chain Query',
    loading: 'Querying CoinGecko Solana...',
    trackLabel: 'Track',
    footer: 'Data by CoinGecko API • Built for Superteam × CoinGecko Long Tail Hackathon',
  },
  es: {
    subtitle: 'Demo funcional para el Long Tail — CoinGecko API × Superteam Solana Hackathon.',
    btn: 'Ejecutar Consulta On-Chain',
    loading: 'Consultando CoinGecko Solana...',
    trackLabel: 'Categoría',
    footer: 'Data by CoinGecko API • Desarrollado para Superteam × CoinGecko Long Tail Hackathon',
  },
};

export default function Home() {
  const [lang, setLang] = useState<Lang>('en');
  const [result, setResult] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const t = I18N[lang];

  async function runCheck() {
    setLoading(true);
    try {
      const res = await fetch('/api/longtail?address=So11111111111111111111111111111111111111112');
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
        <button
          onClick={runCheck}
          disabled={loading}
          style={{ background: '#8DC63F', color: '#0B0F17', border: 'none', padding: '12px 20px', borderRadius: 8, fontWeight: 700, cursor: 'pointer' }}
        >
          {loading ? t.loading : t.btn}
        </button>
        {result && (
          <pre style={{ marginTop: 20, background: '#0B0F17', padding: 16, borderRadius: 8, overflowX: 'auto', fontSize: 12, color: '#14F195' }}>
            {result}
          </pre>
        )}
      </div>

      <footer style={{ marginTop: 32, fontSize: 12, color: '#6B7280' }}>
        {t.footer}
      </footer>
    </main>
  );
}
