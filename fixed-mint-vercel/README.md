# Fixed Mint (Pages Router) — Vercel Ready

This project is a fixed Pages Router Next.js example integrated with Thirdweb React SDK (v4).
It avoids server-side rendering of Thirdweb components by loading the client-only component with dynamic import (ssr: false).

## Env (Vercel)
Set these environment variables in Vercel Project Settings -> Environment Variables:
- NEXT_PUBLIC_THIRDWEB_CLIENT_ID = (your thirdweb client id)
- NEXT_PUBLIC_TW_CONTRACT = 0xf91387e69B21E1914AA5Fc8A40E36C2219cf918c
- NEXT_PUBLIC_CHAIN = sepolia

## Quickstart (local)
1. Copy `.env.example` to `.env.local` and add your Client ID.
2. npm install
3. npm run dev
4. Open http://localhost:3000

This version uses Pages Router (pages/) — do NOT include an `app/` folder when deploying this repository.
