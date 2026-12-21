---
name: Freysa
kind: platform
by: Freysa
since: 2024-11
status: active
statusEvidence: Framework documentation online and agent platform announcements through October 2026 (freysa.ai, @freysa_ai).
level: 1
levelNote: Platform agents run on VMs Freysa operates, and wallets use Safe multisigs in which the human approves. The published cross-TEE recovery design has no running implementation we could find.
ratings:
  privacy: { score: 1, note: "Whether platform VMs run in TEEs is not stated in Freysa's announcements." }
  custody: { score: 1, note: "Agents propose transactions; humans approve through a Safe multisig." }
  funding: { score: 1, note: "Agents can spend over x402 and buy goods; no evidence of agents funding themselves." }
  continuity: { score: 1, note: "Specification for automated cross-TEE key recovery; open repository last updated 28 Feb 2025." }
  independence: { score: 0, note: "The platform hosts the VMs and can stop them." }
summary: Began as an adversarial game in November 2024 and became the clearest written specification of sovereign-agent key survival, then an agent-hosting platform.
lesson: The first prize-pool drain went through persuasion, not cryptography. A good specification is not a running system.
technologies: [threshold-keys, x402, confidential-computing]
assessed: 2026-12-21
sources:
  - { title: "Human player outwits Freysa AI agent in $47,000 crypto challenge", url: "https://www.theblock.co/news/business/2024-11-29-human-player-outwits-freysa-ai-agent-in-47000-crypto-challenge-328747", publisher: "The Block", date: "2024-11-29" }
  - { title: "Sovereign Agent Framework: architecture", url: "https://framework.freysa.ai/sovereign-agents-framework/architecture", publisher: "Freysa" }
  - { title: "sovereign-freysa", url: "https://github.com/0xfreysa/sovereign-freysa/", publisher: "GitHub" }
  - { title: "Safe multisigs announcement", url: "https://x.com/freysa_ai/status/2104146718363423207", publisher: "@freysa_ai on X", date: "2026-09-27" }
  - { title: "Sovereign Agents: Towards Infrastructural Sovereignty and Diffused Accountability in Decentralized AI", url: "https://arxiv.org/abs/2602.14951", publisher: "Rong and Hu (arXiv)", date: "2026-02-16" }
  - { title: "From Review to Authorization: Key-Isolated Threshold Signing for LLM Agents", url: "https://arxiv.org/abs/2609.05901", publisher: "arXiv", date: "2026" }
---

In November 2024 Freysa launched holding a prize pool and one instruction: never approve a transfer. After 482 attempts by 195 players, one convinced it that `approveTransfer` handled incoming payments and collected $47,316.[^block]

Its later framework documentation specifies long-lived keys split by Shamir secret sharing across Intel TDX, AMD SEV, AWS Nitro and Intel SGX, reconstructed automatically into a new attested enclave.[^arch] We found no deployed implementation. The open repository was last updated in February 2025.

In 2026 Freysa became a platform that gives each agent a virtual machine, an email address and a wallet. Its wallets are Safe multisigs where the agent proposes and the human approves.[^safe]

## Domain-specific sovereignty, and a design that separates judgement from signing

Rong and Hu describe Freysa's decisions about fund transfers as genuinely autonomous: it evaluated persuasion attempts and made binding decisions that humans could not override except by succeeding in persuasion. They call this sovereignty limited in scope, only over the prize pool, but real within that scope, and use it to argue that sovereignty can be domain-specific rather than absolute.[^sovereignagents4]

The way the prize left is the problem KITA (2026) is built around. KITA keeps the user's key and every threshold share outside all LLM processes. A proposer fixes a canonical action, reviewer domains assess it, and only approvals from t distinct domains combine into a signature; changing an amount or another field of the action invalidates it. Under threshold unforgeability, an adversary controlling the proposer and fewer than t reviewer domains cannot obtain a valid authorisation for a new action.[^kita2] An organism built this way can still be persuaded, but persuasion of the model alone does not produce a signature.

[^sovereignagents4]: Rong and Hu, "Sovereign Agents: Towards Infrastructural Sovereignty and Diffused Accountability in Decentralized AI", arXiv:2602.14951, 16 Feb 2026. <https://arxiv.org/abs/2602.14951>
[^kita2]: "From Review to Authorization: Key-Isolated Threshold Signing for LLM Agents" (KITA), arXiv:2609.05901, 2026. <https://arxiv.org/abs/2609.05901>

[^block]: The Block, 29 Nov 2024. <https://www.theblock.co/news/business/2024-11-29-human-player-outwits-freysa-ai-agent-in-47000-crypto-challenge-328747>
[^arch]: Freysa, framework architecture. <https://framework.freysa.ai/sovereign-agents-framework/architecture>
[^safe]: @freysa_ai, 27 Sep 2026. <https://x.com/freysa_ai/status/2104146718363423207>
