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
verified: 2026-12-05
sources:
  - { title: "Q3 2026 Quarterly Report", url: "https://safefoundation.org/reports/q3-2026", publisher: "Safe Foundation", date: "2026-10-30" }
  - { title: "Safe Modules", url: "https://docs.safe.global/advanced/smart-account-modules", publisher: "Safe" }
  - { title: "Roles Modifier", url: "https://docs.zodiac.eco/developers/roles", publisher: "Zodiac", date: "2026-11-19" }
  - { title: "Permission an AI agent", url: "https://docs.zodiac.eco/developers/roles/ai-agents", publisher: "Zodiac", date: "2026-11-13" }
  - { title: "Post-Mortem – ERC-1271 Authorization Bypass in Zodiac Roles Modifier v2.1.0 and Delay Modifier v1.1.0", url: "https://engineering.gnosisguild.org/posts/zodiac-post-mortem", publisher: "Gnosis Guild", date: "2026-06-19" }
  - { title: "Token transfers for 0x6c7cce68…c9c5", url: "https://eth.blockscout.com/api/v2/transactions/0x6c7cce68b6373dd0e645e6667d46788f49da5a4afc286bc363a2bf34f0a8c9c5/token-transfers", publisher: "Blockscout", date: "2026-11-16" }
  - { title: "0xCERT-2026-0363", url: "https://www.0xcert.com/advisory/0xCERT-2026-0363", publisher: "0xCERT", date: "2026-11-16" }
  - { title: "ERC-7715", url: "https://github.com/ethereum/ERCs/blob/master/ERCS/erc-7715.md", publisher: "ethereum/ERCs", date: "2026-11-29" }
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

[^safeq3]: Safe Foundation, Q3 2026 Quarterly Report, 30 Oct 2026. <https://safefoundation.org/reports/q3-2026>
[^modules]: Safe, "Safe Modules". <https://docs.safe.global/advanced/smart-account-modules>
[^roles]: Zodiac, "Roles Modifier", page last updated 19 Nov 2026. <https://docs.zodiac.eco/developers/roles>
[^agent]: Zodiac, "Permission an AI agent", page last updated 13 Nov 2026. <https://docs.zodiac.eco/developers/roles/ai-agents>
[^tx]: Blockscout, token transfers for `0x6c7cce68…c9c5`. <https://eth.blockscout.com/api/v2/transactions/0x6c7cce68b6373dd0e645e6667d46788f49da5a4afc286bc363a2bf34f0a8c9c5/token-transfers>
[^cert]: 0xCERT-2026-0363, 16 Nov 2026. <https://www.0xcert.com/advisory/0xCERT-2026-0363>
[^pm]: Gnosis Guild, 19 Jun 2026. <https://engineering.gnosisguild.org/posts/zodiac-post-mortem>
