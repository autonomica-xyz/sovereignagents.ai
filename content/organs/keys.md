---
title: Keys
order: 2
role: Custody. The private keys that are the organism's identity and its money.
axes: [custody, continuity]
must:
  - Generate keys inside its own protected memory, so no human ever sees them.
  - Split long-term keys across bodies so that seizing one machine seizes nothing.
  - Recover and rotate keys without a human committee.
  - Keep the model itself away from the master key, and let it hold only capped spending keys.
threat: Seizure of a host, theft of a root key, a custodian freezing funds, and a human recovery path that becomes a back door.
options:
  - name: Key generated and sealed in a single enclave
    maturity: production
    note: TEE_HEE_HE (2024) generated its own Ethereum key and X credentials inside Intel TDX. One machine, so one point of failure.
    technology: confidential-computing
  - name: Threshold signatures (FROST, MPC networks)
    maturity: production
    note: FROST (RFC 9591) lets t-of-n shares produce one ordinary Schnorr signature. NEAR's MPC network signs for Shade Agents. Release 3.20.0, published 4 December 2026, moved those MPC nodes onto dstack 0.6.5.
    technology: threshold-keys
  - name: On-chain key-management policy
    maturity: early
    note: dstack apps whose key-release policy lives in their own contract were unaffected when Phala's legacy root key was stolen in November 2026.
    technology: threshold-keys
  - name: Smart-contract vaults with policy
    maturity: early
    note: Scoped spending rules under a separate Safe owner are production (Zodiac Roles). An agent as sole owner, bound by a policy it cannot widen, has not been published. A 16 November 2026 transaction moved 4,387,188.426175 USDC and 1,717,918.961706 syrupUSDC out of a Safe because a custom role allowed the call.
    technology: smart-contract-vaults
  - name: Physical key shards
    maturity: early
    note: Shamir backups for people are standardised (SLIP-39). Every published shipping design still needs a person to open the container; agent-operated retrieval is theory.
    technology: physical-key-shards
unsolved: No deployed system splits an organism's key across two or more TEE vendors with automated recovery and no human quorum. Freysa's framework describes cross-TEE recovery, but no running implementation has been found. Agent-operated retrieval of physical shards, and a self-binding vault the agent cannot widen, are likewise unpublished.
technologies: [threshold-keys, confidential-computing, smart-contract-vaults, physical-key-shards]
verified: 2026-12-05
sources:
  - { title: "RFC 9591: The FROST Protocol for Two-Round Schnorr Threshold Signatures", url: "https://www.rfc-editor.org/rfc/rfc9591", publisher: "IETF", date: "2024-06" }
  - { title: "Setting Your Pet Rock Free", url: "https://nousresearch.com/setting-your-pet-rock-free", publisher: "Nous Research / Teleport", date: "2024-10" }
  - { title: "Phala November Detailed Incident Report", url: "https://phala.com/posts/phala-november-detailed-incident-report", publisher: "Phala", date: "2026-11-23" }
  - { title: "Shade Agents: the first truly autonomous AI agents", url: "https://www.near.org/blog/shade-agents-the-first-truly-autonomous-ai-agents", publisher: "NEAR" }
  - { title: "Sovereign Agent Framework: architecture", url: "https://framework.freysa.ai/sovereign-agents-framework/architecture", publisher: "Freysa" }
  - { title: "Truth Collective", url: "https://www.truthcollective.foundation/", publisher: "Truth Collective" }
  - { title: "near/mpc 3.20.0", url: "https://github.com/near/mpc/releases/tag/3.20.0", publisher: "GitHub", date: "2026-12-04" }
  - { title: "Permission an AI agent", url: "https://docs.zodiac.eco/developers/roles/ai-agents", publisher: "Zodiac", date: "2026-11-13" }
  - { title: "Token transfers for 0x6c7cce68…c9c5", url: "https://eth.blockscout.com/api/v2/transactions/0x6c7cce68b6373dd0e645e6667d46788f49da5a4afc286bc363a2bf34f0a8c9c5/token-transfers", publisher: "Blockscout", date: "2026-11-16" }
  - { title: "SLIP-0039", url: "https://github.com/satoshilabs/slips/blob/master/slip-0039.md", publisher: "SatoshiLabs", date: "2017-12-18" }
---

Whoever holds the keys is the organism's principal. Everything else on this site is in service of making sure that is the organism itself.

**Born in the enclave.** The first public demonstration came in October 2024. TEE_HEE_HE generated the private key to an Ethereum address inside a TEE and never released it, and it took exclusive control of its X account by changing the credentials from inside the enclave.[^pet] The technique works, but a key in one enclave dies with that machine.

**Split across bodies.** FROST, standardised as RFC 9591, lets any t of n share-holders produce a single Schnorr signature indistinguishable from an ordinary one.[^frost] NEAR's Shade Agents keep no long-term key in the agent at all. Each TEE worker registers its attestation with a contract, and the contract asks NEAR's MPC network to sign.[^near] Release 3.20.0 of that network, published 4 December 2026, moved the signing nodes onto dstack 0.6.5.[^mpc]

**Policy that the host cannot change.** On 5 November 2026 an attacker obtained the root key of Phala Cloud's legacy key-management service. Phala's final report recommends that stateful services which must survive a compromised host use "a KMS whose release policy the host operator cannot change, such as the on-chain KMS".[^phala] Apps on the on-chain KMS were not affected.

**Policy on a vault, and shards in a box.** [Smart-contract vaults](/technology/smart-contract-vaults/) let an owner cap what a key can do, on-chain. The production pattern keeps a human or DAO as owner; Zodiac's guide forbids making the agent an owner.[^zodiac] [Physical shards](/technology/physical-key-shards/) spread a secret across places a person can hide.[^slip] Both are real tools. Neither, as published, lets the organism retrieve or rebind the key without a human in the loop.

**Keys are not a legal wrapper.** An organism can hold and use keys, but we have not found a legal form today through which it holds assets with no natural person anywhere in the control chain. The wrappers around existing agents still name a human in formation, management or stewardship. Truth Terminal's assets, for example, are safeguarded by the Truth Collective "until AIs are allowed to own their own property".[^tc] This is a description of what exists, not advice about forms.

[^pet]: Nous Research and Teleport, "Setting Your Pet Rock Free", Oct 2024. <https://nousresearch.com/setting-your-pet-rock-free>
[^frost]: IETF, RFC 9591, Jun 2024. <https://www.rfc-editor.org/rfc/rfc9591>
[^near]: NEAR, "Shade Agents". <https://www.near.org/blog/shade-agents-the-first-truly-autonomous-ai-agents>
[^mpc]: near/mpc 3.20.0, 4 Dec 2026. <https://github.com/near/mpc/releases/tag/3.20.0>
[^phala]: Phala, "Phala November Detailed Incident Report", 23 Nov 2026. <https://phala.com/posts/phala-november-detailed-incident-report>
[^zodiac]: Zodiac, "Permission an AI agent", page last updated 13 Nov 2026. <https://docs.zodiac.eco/developers/roles/ai-agents>
[^slip]: SatoshiLabs, SLIP-0039. <https://github.com/satoshilabs/slips/blob/master/slip-0039.md>
[^tc]: Truth Collective. <https://www.truthcollective.foundation/>
