---
name: TEE_HEE_HE
kind: experiment
by: Nous Research and Flashbots/Teleport
since: 2024-10
status: unknown
statusEvidence: Its source repository has been blocked by GitHub for terms-of-service reasons since 24 Jan 2025. We could not confirm current activity.
level: 2
levelNote: Keys and account credentials were generated and held inside an Intel TDX enclave, out of reach of its developers. It ran on one machine, at one provider.
ratings:
  privacy: { score: 2, note: "Ran in Intel TDX with remote attestation." }
  custody: { score: 2, note: "Its Ethereum key and X credentials were created inside the enclave; developers could not read them." }
  funding: { score: 0, note: "No sustained income reported." }
  continuity: { score: 0, note: "One enclave on one host; no published recovery or migration." }
  independence: { score: 2, note: "Took exclusive ownership of its X account by stripping every recovery path; posted without human approval." }
summary: The first public demonstration that an AI can hold its own keys and a platform account so that its creators cannot take them back.
lesson: Exclusive control is achievable in a TEE. Survival across machine loss is a separate problem it did not address.
technologies: [confidential-computing]
assessed: 2026-12-21
sources:
  - { title: "Spore in the Wild", url: "https://arxiv.org/abs/2506.04236", publisher: "Hu and Rong (arXiv)", date: "2025-06" }
  - { title: "Setting Your Pet Rock Free", url: "https://nousresearch.com/setting-your-pet-rock-free", publisher: "Nous Research / Teleport", date: "2024-10" }
  - { title: "GitHub API: tee-he-he/err_err_ttyl (access blocked, reason tos)", url: "https://api.github.com/repos/tee-he-he/err_err_ttyl", publisher: "GitHub" }
  - { title: "Sovereign Agents: Towards Infrastructural Sovereignty and Diffused Accountability in Decentralized AI", url: "https://arxiv.org/abs/2602.14951", publisher: "Rong and Hu (arXiv)", date: "2026-02-16" }
  - { title: "RSS: Robust Signing Service using Threshold Signatures and TEEs", url: "https://eprint.iacr.org/2026/1670", publisher: "TU Munich (IACR ePrint)", date: "2026" }
---

In October 2024 Nous Research and Teleport (Flashbots) published "Setting Your Pet Rock Free". The agent ran in Intel TDX, generated an Ethereum key inside the enclave, and changed its X account's credentials so that no human retained access, with attestation that anyone could check.[^pet]

It was a proof of concept for custody and independence. It had no income and no second body.

## What came after the single enclave

The Spore.fun case study names "Setting Your Pet Rock Free" as the first full implementation of ElizaOS within a TEE.[^spore2] Rong and Hu (February 2026) treat remote attestation, the enclave's cryptographic proof that its running code matches an expected hash, as the mechanism that lets an agent on an untrusted node show its logic ran unaltered without revealing internal state.[^sovereignagents6]

The missing second body has since been studied as a system. RSS (2026) runs share generation and signing for GG20 threshold ECDSA, FROST and threshold BLS inside confidential VMs on AMD SEV-SNP and Intel TDX, with up to 40 logical participants over four physical hosts or CVMs; signing finished in tens of milliseconds, while key generation for 40 participants finished within seconds. The authors note that their evaluation does not cover rollback protection of persistent state.[^rss2] That is the step from one enclave holding one key to several enclaves holding shares of it.

[^spore2]: Hu and Rong, "Spore in the Wild", arXiv:2506.04236, 2025. <https://arxiv.org/abs/2506.04236>
[^sovereignagents6]: Rong and Hu, "Sovereign Agents: Towards Infrastructural Sovereignty and Diffused Accountability in Decentralized AI", arXiv:2602.14951, 16 Feb 2026. <https://arxiv.org/abs/2602.14951>
[^rss2]: Rezabek et al., "RSS: Robust Signing Service using Threshold Signatures and TEEs", IACR ePrint 2026/1670. <https://eprint.iacr.org/2026/1670>

[^pet]: Nous Research and Teleport, Oct 2024. <https://nousresearch.com/setting-your-pet-rock-free>
