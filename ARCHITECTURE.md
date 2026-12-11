# Arquitetura, Pipeline, Framework e Organograma — Solana Token Guard (Checador Pre-Swap)

## Pipeline de Dados
`Endereco do Token -> Proxy Seguro (/api/check) -> Motor de Semaforo (Verde/Amarelo/Vermelho) -> Cartao Explicativo Simples`

## Framework / Stack
- Next.js 16 + TypeScript + Tailwind + Route Handler (/api/check)
- Seguranca: `ENV_ONLY` (chave nunca versionada no repositorio)

## Organograma do Sistema
```mermaid
flowchart TD
  U["Usuario / Juiz"] --> UI["Interface / App (solana-token-guard)"]
  UI --> API["Backend / Route Handler"]
  API --> CG["CoinGecko Pro API (Solana On-Chain)"]
  API --> SOL["Rede Solana (SPL / Pools / MWA)"]
  CG --> UI
```
