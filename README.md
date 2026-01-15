# GhostPay 👻💸

**Privacy-Preserving Payments for Creators on Solana.**

Built for the **Solana Privacy Hackathon 2026**.

## 🏆 Bounty Tracks & Integrations

### 1. Privacy Cash ($15k)
**Integration:** Shielded Payments using `privacy-cash-sdk`.
- We use Privacy Cash's generic privacy pool to break the link between the fan's wallet and the creator's payout.
- **Code:** `src/lib/privacy-cash.ts` wraps the `executeShieldedPayment` flow.

### 2. Arcium ($10k)
**Integration:** Encrypted State using `@arcium-hq/client`.
- Private messages from fans are encrypted using Arcium's confidential computing network (MPC).
- Only the creator can decrypt the message after the payment proves successful.
- **Code:** `src/lib/arcium.ts` handles the `encrypt` and `reveal` logic.

### 3. Range Security ($1.5k)
**Integration:** Compliance Screening using Range Risk API.
- Before any shield interaction, we screen the fan's wallet address against OFAC/Sanctions lists using Range.
- **Code:** `src/lib/range.ts` provides the `validateCompliance` check.

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Solana Wallet (Phantom/Solflare)

### Installation

```bash
cd frontend
npm install
npm run dev
```

## 🏗 Architecture

- **Frontend:** Next.js 15, Tailwind CSS, Shadcn UI, Framer Motion (Slush-style Animations)
- **Wallet:** Solana Wallet Adapter
- **RPC:** Helius / Quicknode
- **Privacy Layer:** Privacy Cash (Pools) + Arcium (MPC) + Range (Compliance)
