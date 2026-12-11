import React from 'react';

export const metadata = {
  title: 'Long Tail — CoinGecko × Solana Hackathon',
  description: 'Data by CoinGecko API on Solana',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body style={{ margin: 0, backgroundColor: '#0B0F17', color: '#F3F4F6', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
        {children}
      </body>
    </html>
  );
}
