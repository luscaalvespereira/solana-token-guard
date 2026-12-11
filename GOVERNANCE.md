# Governance & Quality Standards — SafeSwap Guard

1. **Zero Hallucination:** Every metric returned to the user is fetched live from CoinGecko Pro/Analyst API (`/onchain/networks/solana/...`).
2. **ENV_ONLY Security:** `COINGECKO_API_KEY` is read strictly from server-side environment variables and never exposed to the client or committed to Git.
3. **Compliance:** Strictly analytical/educational tool. Does not constitute financial or investment advice.
4. **Trilingual Accessibility:** Full UI and documentation in **English**, **Español**, and **Português Brasileiro**.
