# InstaTelegram starter

This is an early Next.js starter preview for an Instagram-inspired Telegram Mini App.

## Important
This is a demo scaffold, not a production-ready social network. Before launch, implement verified Telegram authentication, secure server-side sessions, strict Supabase Row Level Security policies, private media access, moderation/report/block tools, and abuse protections. Do not put Supabase service-role keys or Telegram bot tokens in browser code.

## Run locally
1. Install Node.js on a computer.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and fill in the Supabase URL and publishable key.
4. Run `npm run dev`.

The current preview uses demo content; likes are only stored in page state.
