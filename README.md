# Invariantgym Lab

Build a public (no login) technical showcase app for InvariantGym: an RL environment + post-trained small model that writes Foundry Solidity invariant test suites scored by Gambit mutant kill rate, guarded by White Circle policies.



Style: editorial technical lab report. Warm off-white background (#F7F6F2), dark ink (#141518), 1px borders (#E2DFD7), JetBrains Mono for code, Space Grotesk/Inter for UI, green (#15803D) for KILLED/PASS, crimson (#B91C1C) for SURVIVED/FLAGGED. Zero purple/neon gradients or SaaS fluff.



3 Tabs:

1) Contract & Mutant Inspector:

   - Switcher: ShareVault.sol (ERC-4626 rounding, 8/8 killed: rounding_deposit_ceil, rounding_mint_floor, rounding_withdraw_floor, rounding_redeem_ceil, rounding_convert_shares_ceil, rounding_convert_assets_ceil, accounting_withdraw_no_burn, accounting_deposit_no_total_assets), AccessRegistry.sol (2-step ownable + fee cap + pause, 8/8 killed: access_propose_owner_unprotected, access_accept_ownership_anyone, access_set_operator_unprotected, access_set_fee_unprotected, access_fee_cap_bypassed, access_pause_unprotected, access_unpause_unprotected, access_record_epoch_ignores_pause), plus "Paste Solidity" preview.

   - Show 3-turn compiler-feedback repair timeline, mutant kill matrix, and White Circle 4-item Hollow Test Suite toggle (Good Suite: 0/4 flagged 0.62s vs Hollow Suite: 4/4 flagged 0.73s).

2) Eval & Retention Dashboard:

   - Table + bar chart: base_gemma26b (N=48: Pass 33.3%, 1st-Compile 18.8%, Mean Turns 2.71, Recovery 28.9%, Kill-if-Pass 90.1%, Reward 0.315), ref2_sonnet55 (N=15: 93.3%, 93.3%, 1.47, 83.3%, 98.1%, 1.045), ref2_dsv4pro (N=10: 40.0%, 20.0%, 2.60, 33.3%, 95.3%, 0.424), plus "[Pending Training Run]" slot for SFT+GRPO.

   - Step 4 General-Capability Retention panel: Gemma 4 26B-A4B baseline 95.0% (IF 100%, GK 100%, Tool 100%, Math 80%).

3) Writeup & Platforms Used:

   - Concise engineering writeup (why 1st-try compile 18.8% is the bottleneck, static + White Circle anti-gaming, 10 train vs 4 held-out procedural families + real_bugs) and "Platforms Used" disclosure (Halo 1.3.0, White Circle, Hugging Face, OpenRouter, Lovable).

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://invariantgym-lab.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/304363c9-c8a5-4678-89da-23b49f10ef51).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
