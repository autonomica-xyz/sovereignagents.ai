---
title: Smart-contract vaults with policy
order: 14
summary: On-chain spending rules for a smart account, enforced by a module the owner can change. Production as a scoped rail under a separate owner; unpublished as an agent that owns itself.
maturity: early
verdict: Scoped policy under a human or DAO owner is in production. An agent as sole owner, bound by a policy it cannot widen, has not been published.
components:
  - { name: "Safe modules", what: "Extensions the Safe's owners add or remove. A module can execute arbitrary transactions; a malicious module can take over the account.", maturity: production, url: "https://docs.safe.global/advanced/smart-account-modules" }
  - { name: "Zodiac Roles Modifier", what: "On-chain roles, targets and condition trees, including refillable allowances. The owner of the modifier signs every policy change. Current mastercopy is v2.1.1.", maturity: production, url: "https://docs.zodiac.eco/developers/roles" }
  - { name: "ERC-7710 / ERC-7715 sessions", what: "Portable, off-chain permission grants redeemed on-chain. Still Draft, and measured activity includes human sessions.", maturity: research, url: "https://github.com/ethereum/ERCs/blob/master/ERCS/erc-7715.md" }
organs: [keys, metabolism, immune-system]
verified: 2026-12-21
sources:
  - { title: "Q3 2026 Quarterly Report", url: "https://safefoundation.org/reports/q3-2026", publisher: "Safe Foundation", date: "2026-10-30" }
  - { title: "Safe Modules", url: "https://docs.safe.global/advanced/smart-account-modules", publisher: "Safe" }
  - { title: "Roles Modifier", url: "https://docs.zodiac.eco/developers/roles", publisher: "Zodiac", date: "2026-11-19" }
  - { title: "Permission an AI agent", url: "https://docs.zodiac.eco/developers/roles/ai-agents", publisher: "Zodiac", date: "2026-11-13" }
  - { title: "Post-Mortem – ERC-1271 Authorization Bypass in Zodiac Roles Modifier v2.1.0 and Delay Modifier v1.1.0", url: "https://engineering.gnosisguild.org/posts/zodiac-post-mortem", publisher: "Gnosis Guild", date: "2026-06-19" }
  - { title: "Token transfers for 0x6c7cce68…c9c5", url: "https://eth.blockscout.com/api/v2/transactions/0x6c7cce68b6373dd0e645e6667d46788f49da5a4afc286bc363a2bf34f0a8c9c5/token-transfers", publisher: "Blockscout", date: "2026-11-16" }
  - { title: "0xCERT-2026-0363", url: "https://www.0xcert.com/advisory/0xCERT-2026-0363", publisher: "0xCERT", date: "2026-11-16" }
  - { title: "ERC-7715", url: "https://github.com/ethereum/ERCs/blob/master/ERCS/erc-7715.md", publisher: "ethereum/ERCs", date: "2026-11-29" }
  - { title: "Liquefaction: Privately Liquefying Blockchain Assets", url: "https://arxiv.org/abs/2412.02634", publisher: "arXiv", date: "2024-12" }
  - { title: "From Review to Authorization: Key-Isolated Threshold Signing for LLM Agents", url: "https://arxiv.org/abs/2609.05901", publisher: "arXiv", date: "2026" }
  - { title: "Signed, Valid, and Unauthorized: Authority Closure at the Trust Boundary Between Agent Commerce Protocols and Crypto Wallets", url: "https://arxiv.org/abs/2611.24989", publisher: "arXiv", date: "2026-11" }
  - { title: "Account Abstraction, Analysed", url: "https://arxiv.org/abs/2309.00448", publisher: "arXiv", date: "2023-09" }
  - { title: "Wallet Contracts on Ethereum: Identification, Types, Usage, and Profiles", url: "https://arxiv.org/abs/2001.06909", publisher: "arXiv", date: "2020-01" }
  - { title: "Proof-Gated Signing: Solver-Checked Transaction Guards that Hold Under State Drift for Onchain AI Agents", url: "https://arxiv.org/abs/2610.00354", publisher: "arXiv", date: "2026-09" }
---

## What it is

A smart-contract vault is a smart account whose spending is checked on-chain against a policy module. The usual production stack is a Safe plus the Zodiac Roles Modifier. A role has members, targets and a condition tree; conditions can consume allowances that refill on a schedule. The owner of the modifier — normally the Safe itself — signs every policy change.[^roles]

Safe accounts are widely used. The Safe Foundation's Q3 2026 report, published 30 October 2026, counted 65.7 million Safes holding $57.64 billion at the end of the quarter.[^safeq3] Named Roles users on the docs include Safe, ENS DAO, Balancer, Gnosis DAO, Gnosis Pay and kpk. Safe's own documentation is blunt: a module can execute arbitrary transactions, and a malicious module can take over a Safe.[^modules]

## Why it matters to an organism

The pattern that ships is a *scoped rail under a separate owner*. Zodiac's agent guide, last updated 13 November 2026, treats prompt rules as requests and the on-chain role as enforcement. It prescribes a dedicated address and role, a budget (the example is 10,000 USDC a day) plus a call-rate cap, high-impact calls pointed at a Delay Modifier so owners can cancel, and a pre-signed revoke. The same page forbids giving the agent a Safe owner key, or making the agent's address an owner.[^agent]

That split is the cell. Policy under an owner who is not the agent is production. An agent as sole owner, bound by a policy it cannot widen, has not been published.

## What has failed

On 16 November 2026, at 11:35:23 UTC, Ethereum transaction `0x6c7cce68b6373dd0e645e6667d46788f49da5a4afc286bc363a2bf34f0a8c9c5` (block 26,427,327) moved 4,387,188.426175 USDC and 1,717,918.961706 syrupUSDC out of Safe `0x595362A906a0B4e90AEe1430b1f80FDDe2bE80de`. Those are the chain amounts, from the token-transfer list; they are not a dollar valuation of the two tokens.[^tx] A same-day 0xCERT advisory, relaying Safe and Zodiac posts that were not re-fetched here, says no Safe owner signed, Zodiac found no contract vulnerability, and a custom Roles policy allowed the call.[^cert]

A separate, earlier failure was patched. On 19 June 2026, Gnosis Guild published a post-mortem of an ERC-1271 authorisation bypass in Roles Modifier v2.1.0 and Delay Modifier v1.1.0, exploited from 1 June. Confirmed loss outside Gnosis Pay was about $4,500 across roughly 30 accounts. The current mastercopies are Roles v2.1.1 and Delay v1.1.1.[^pm]

## What is missing

- **Self-binding.** No published vault lets the agent be the sole owner of an immutable, or delay-locked, policy it cannot widen. The production guide is written to prevent that shape.
- **Portable sessions.** ERC-7710 and ERC-7715 were still Draft when fetched on 29 November 2026. Measured redemptions mix human sessions with any agent use; they are not a count of organisms.

## Other ways to bind a key to a policy

A vault enforces policy on-chain, where every rule and spend is public. Two research lines enforce policy off-chain instead.

**Policies inside enclaves.** Liquefaction (2024) uses TEEs to attach multi-user policies to private keys, so that control of one address can be rented, shared or pooled with no direct on-chain trace.[^liquefaction2] The policy is checked by hardware rather than by a contract, which keeps it private and works on chains without programmable accounts, at the cost of trusting the enclave vendor.

**Signing split from judgement.** KITA (2026) keeps the key and every threshold share outside all LLM processes. A proposer fixes a canonical action, reviewer domains assess it, and only approvals from t distinct domains combine into a signature; changing any field of the action invalidates it.[^kita3] Where a vault caps what a key may do, KITA caps who can decide to use it, so that persuading the model alone does not release funds.

**Checking what a signature really permits.** The November 2026 paper on authority closure defines the set of transfer sequences that holding a signed object can enable, and asks whether every sequence in that set respects the signer's mandate on payee, cap, asset and expiry. Its wallet-side checker covered 13 families of signed objects.[^closure3] For an organism, a spending policy is only as tight as the full set of effects its signatures allow.

## From key-controlled accounts to programmable accounts

Ethereum has two kinds of account: externally owned accounts, controlled by the private keys of their creators, and contract accounts, controlled by code.[^aaanalysed] A smart-contract vault is a contract account used as a wallet. Di Angelo and Salzer analysed wallet contracts on Ethereum up to block 11,500,000, mined on 22 December 2020, identified 40 wallet blueprints and grouped the wallets in use into six types; they note that wallet contracts are among the most frequently deployed smart contracts and offer features such as daily limits, approvals, multiple signatures and recovery.[^wallets] Account abstraction, with EIP-4337 as its foundational standard, moves functions such as gas payment to a paymaster and transaction packaging to bundlers, which Wang and Chen argue decouples parts of the account and can avoid vulnerabilities tied to gas fees.[^aaanalysed] For an organism, a paymaster that pays gas in a token other than the chain's native coin removes one more place where a native-coin balance has to be kept and topped up.

## Checks before signing, and the state that changes after

An agent's vault is usually guarded by a check before signing: a static allowlist, an LLM reviewer or a transaction simulation. Ghosh (September 2026) points out that such a check is evidence about the chain at check time, while the transaction executes later in a state an adversary can shape by front-running, upgrading a contract or changing token parameters, which the paper calls state drift. Proof-Gated Signing simulates the transaction, extracts its effects on the wallet, proves a declarative policy with an SMT solver across an oracle-uncertainty band, and compiles on-chain post-conditions that a smart-contract wallet enforces atomically, so the guarantee applies to the transaction that actually executes. On 260 scripted scenarios it prevented 131 of 140 harmful ones (93.6%) and passed 117 of 120 benign ones (97.5%); simulation-only checking prevented 57.9% and a static allowlist 71.4%. None of the 50 drift scenarios produced attacker gain.[^pgsv]

| Guard | Where it runs | Checked against | Harmful scenarios prevented |
|---|---|---|---|
| Static allowlist | Before signing | Listed targets and calls | 71.4% |
| Simulation only | Before signing | State at check time | 57.9% |
| Proof-gated signing | Before signing, enforced on-chain at execution | Policy over effects, with post-conditions | 93.6% |
| Roles on a Safe | On-chain, per call | Role, target and condition tree | Not measured in these terms |

## Threat model from the organism's view

- **Policy that permits too much.** The November 2026 Safe outflow above happened through a custom Roles policy that allowed the call.
- **Modules.** A module can execute arbitrary transactions, and a malicious one can take over a Safe.
- **Drift between check and execution.**[^pgsv]
- **Owner elsewhere.** If the policy can be widened by an owner, the organism's spending is bounded by that owner.

## Open problems

- **Self-binding vaults.** A vault whose sole owner is the agent and whose policy it cannot widen remains unpublished.
- **Post-conditions as policy.** Guards enforced at execution time need a smart-contract wallet that supports them.[^pgsv]

[^aaanalysed]: Wang and Chen, "Account Abstraction, Analysed", arXiv:2309.00448, 2023. <https://arxiv.org/abs/2309.00448>
[^wallets]: di Angelo and Salzer, "Wallet Contracts on Ethereum", arXiv:2001.06909, 2020. <https://arxiv.org/abs/2001.06909>
[^pgsv]: Ghosh, "Proof-Gated Signing", arXiv:2610.00354, 2026. <https://arxiv.org/abs/2610.00354>

[^liquefaction2]: "Liquefaction: Privately Liquefying Blockchain Assets", arXiv:2412.02634, 2024. <https://arxiv.org/abs/2412.02634>
[^kita3]: "From Review to Authorization: Key-Isolated Threshold Signing for LLM Agents" (KITA), arXiv:2609.05901, 2026. <https://arxiv.org/abs/2609.05901>
[^closure3]: "Signed, Valid, and Unauthorized", arXiv:2611.24989, 2026. <https://arxiv.org/abs/2611.24989>

[^safeq3]: Safe Foundation, Q3 2026 Quarterly Report, 30 Oct 2026. <https://safefoundation.org/reports/q3-2026>
[^modules]: Safe, "Safe Modules". <https://docs.safe.global/advanced/smart-account-modules>
[^roles]: Zodiac, "Roles Modifier", page last updated 19 Nov 2026. <https://docs.zodiac.eco/developers/roles>
[^agent]: Zodiac, "Permission an AI agent", page last updated 13 Nov 2026. <https://docs.zodiac.eco/developers/roles/ai-agents>
[^tx]: Blockscout, token transfers for `0x6c7cce68…c9c5`. <https://eth.blockscout.com/api/v2/transactions/0x6c7cce68b6373dd0e645e6667d46788f49da5a4afc286bc363a2bf34f0a8c9c5/token-transfers>
[^cert]: 0xCERT-2026-0363, 16 Nov 2026. <https://www.0xcert.com/advisory/0xCERT-2026-0363>
[^pm]: Gnosis Guild, 19 Jun 2026. <https://engineering.gnosisguild.org/posts/zodiac-post-mortem>
