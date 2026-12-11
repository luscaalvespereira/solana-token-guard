# SafeSwap Guard — Plain-Language Pre-Swap Shield for Solana

> **Data by CoinGecko API** | Hackathon Long Tail (CoinGecko API x Superteam Solana)

## Descricao
Aplicativo web em linguagem simples (Legal Design aplicado a cripto) onde qualquer iniciante cola um token Solana e recebe um semaforo claro de risco antes de fazer swap.

## O que e novo desde 01/12/2026
- Projeto criado integralmente para o Hackathon Long Tail (janela 01/12/2026 a 15/12/2026).

## How CoinGecko API is used
Consome /onchain/simple/networks/solana/token_price/{addrs}?include_24hr_price_change=true e /onchain/networks/solana/tokens/{addr}.

## How Solana is used
Inspeciona tokens SPL e pools Solana antes do swap, traduzindo dados tecnicos em alertas simples para usuarios finais.

## Setup local
1. Copie `.env.example` para `.env.local` e preencha `COINGECKO_API_KEY`.
2. Instale dependencias: `npm install`
3. Rode localmente: `npm run dev`
