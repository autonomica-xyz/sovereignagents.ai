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
verified: 2026-12-21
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
  - { title: "UC Non-Interactive, Proactive, Threshold ECDSA", url: "https://eprint.iacr.org/2020/492", publisher: "IACR ePrint", date: "2020" }
  - { title: "RSS: Robust Signing Service using Threshold Signatures and TEEs", url: "https://eprint.iacr.org/2026/1670", publisher: "TU Munich (IACR ePrint)", date: "2026" }
  - { title: "TeeDAO: A Decentralized Autonomous Organization for Heterogeneous TEEs", url: "https://arxiv.org/abs/2606.04912", publisher: "arXiv", date: "2026-06-03" }
  - { title: "From Review to Authorization: Key-Isolated Threshold Signing for LLM Agents", url: "https://arxiv.org/abs/2609.05901", publisher: "arXiv", date: "2026" }
  - { title: "One-Time Programs from Commodity Hardware", url: "https://eprint.iacr.org/2022/1257", publisher: "IACR ePrint", date: "2022" }
  - { title: "Liquefaction: Privately Liquefying Blockchain Assets", url: "https://arxiv.org/abs/2412.02634", publisher: "arXiv", date: "2024-12" }
  - { title: "DelegaTEE: Brokered Delegation Using Trusted Execution Environments", url: "https://eprint.iacr.org/2018/160", publisher: "IACR ePrint", date: "2018" }
  - { title: "Cassiopeia: Practical On-Chain Witness Encryption", url: "https://eprint.iacr.org/2023/635", publisher: "IACR ePrint", date: "2023" }
  - { title: "SoK: Cryptographic Key Recovery for Cryptoasset Custody and Financial Technologies", url: "https://arxiv.org/abs/2608.07104", publisher: "arXiv", date: "2026-08" }
  - { title: "Towards Self-Recovery and Metadata Privacy in Social Vault Recovery with Apollo", url: "https://arxiv.org/abs/2507.19484", publisher: "ArXiv", date: "2026" }
---

Whoever holds the keys is the organism's principal. Everything else on this site is in service of making sure that is the organism itself.

**Born in the enclave.** The first public demonstration came in October 2024. TEE_HEE_HE generated the private key to an Ethereum address inside a TEE and never released it, and it took exclusive control of its X account by changing the credentials from inside the enclave.[^pet] The technique works, but a key in one enclave dies with that machine.

**Split across bodies.** FROST, standardised as RFC 9591, lets any t of n share-holders produce a single Schnorr signature indistinguishable from an ordinary one.[^frost] NEAR's Shade Agents keep no long-term key in the agent at all. Each TEE worker registers its attestation with a contract, and the contract asks NEAR's MPC network to sign.[^near] Release 3.20.0 of that network, published 4 December 2026, moved the signing nodes onto dstack 0.6.5.[^mpc]

**Policy that the host cannot change.** On 5 November 2026 an attacker obtained the root key of Phala Cloud's legacy key-management service. Phala's final report recommends that stateful services which must survive a compromised host use "a KMS whose release policy the host operator cannot change, such as the on-chain KMS".[^phala] Apps on the on-chain KMS were not affected.

**Policy on a vault, and shards in a box.** [Smart-contract vaults](/technology/smart-contract-vaults/) let an owner cap what a key can do, on-chain. The production pattern keeps a human or DAO as owner; Zodiac's guide forbids making the agent an owner.[^zodiac] [Physical shards](/technology/physical-key-shards/) spread a secret across places a person can hide.[^slip] Both are real tools. Neither, as published, lets the organism retrieve or rebind the key without a human in the loop.

**Keys are not a legal wrapper.** An organism can hold and use keys, but we have not found a legal form today through which it holds assets with no natural person anywhere in the control chain. The wrappers around existing agents still name a human in formation, management or stewardship. Truth Terminal's assets, for example, are safeguarded by the Truth Collective "until AIs are allowed to own their own property".[^tc] This is a description of what exists, not advice about forms.

**Refreshing shares so that old thefts expire.** A threshold key can refresh every share periodically while the public key stays the same, so shares stolen at different times cannot be combined.

**Shares inside enclaves, across vendors.** Share generation and signing can run inside confidential machines across vendors.

**Committees that change without losing the secret.** A committee of attested machines can change its members and reshare the secret without losing it.

**Keeping the signing key out of the mind.** The key and its shares can be kept outside every model process, released only when independent reviewers approve a fixed action.

**Using a key without holding it.** One party can use another's credentials inside an enclave without seeing them.

**Keys that can be used only once.** A one-time program can be evaluated on a single input and nothing else.

**Releasing a secret to a solution, with a committee.** A secret can be locked to a condition and released when a solution is shown.

The mechanisms behind each of these, with their measurements and limits, are set out on the [threshold keys](/technology/threshold-keys/) page.

## Recovery without an operator

Losing a key and losing control are the same event for an organism with no operator to fall back on. A 2026 systematisation of cryptographic key recovery reviewed a 77-paper synthesis corpus and found that recovery is not a single operation: systems may reconstruct an original secret, regenerate a seed, restore a share, reissue a credential, migrate signing authority, restore account control, move assets, or extract forensic artefacts. Its taxonomy separates secret-restoring, hybrid, control-restoring, forensic or extractive, and framework-oriented recovery, and it derives a seven-stage construction model that separates production systems that all call themselves recovery.[^sokrec2]

| Recovery kind | What returns | Organism reading |
|---|---|---|
| Secret-restoring | The original secret or seed-equivalent material | Needs shares or backups gathered in one place |
| Control-restoring | The ability to act, through a new credential or owner | Can be done by changing who may sign, without exposing the old key |
| Social | Shares held by trustees | Trustees are people who must respond |

The SoK notes that a smart-account recovery protocol that rotates ownership avoids exposing the old key but must secure the transfer process.[^sokrec2] For an organism, control-restoring recovery moves the problem from keeping a secret hidden to keeping the rules for changing signers out of anyone else's hands.

**Recovering with nothing remembered.** Apollo, a social vault recovery design, formalises a tension between how much a user must remember and how much recovery metadata stays private. It relies only on a threshold of social reconnection events, which the user or the contacts may start, and hides trustees by giving real or fake (chaff) shares to all of a user's contacts. Its prototype reduced the probability of malicious recovery to under 0.1% for an adversary able to obtain shares from every 1-out-of-2 contacts.[^apollo2] The design assumes contacts who hold shares and reconnect. An organism's bodies and peers could play that role if reconnection between machines can stand in for social reconnection.

## Threat model from the organism's view

- **Loss of control material.** Losing a seed, custody share, hardware device or smart-account credential can remove the ability to act.[^sokrec2]
- **Recovery as a theft path.** A recovery route that an adversary can trigger gives that adversary control.[^sokrec2]
- **Metadata.** Who holds shares, and whether a vault exists, can reveal where to strike.[^apollo2]
- **Ageing shares.** Shares stolen one at a time over a long period can add up unless they are refreshed; see [threshold keys](/technology/threshold-keys/).

## Open problems

- **Machine trustees.** Social recovery assumes people who respond; no published design uses an organism's own bodies as trustees.
- **Recovery after the operator is gone.** Specifications for agent identity that keep a root key on an operator's devices tie the agent's keys to that operator.

[^sokrec2]: Becerra Sanchez, "SoK: Cryptographic Key Recovery for Cryptoasset Custody and Financial Technologies", arXiv:2608.07104, 2026. <https://arxiv.org/abs/2608.07104>
[^apollo2]: Mishra, Colombo and Tennage, "Towards Self-Recovery and Metadata Privacy in Social Vault Recovery with Apollo", arXiv:2507.19484. <https://arxiv.org/abs/2507.19484>


[^pet]: Nous Research and Teleport, "Setting Your Pet Rock Free", Oct 2024. <https://nousresearch.com/setting-your-pet-rock-free>
[^frost]: IETF, RFC 9591, Jun 2024. <https://www.rfc-editor.org/rfc/rfc9591>
[^near]: NEAR, "Shade Agents". <https://www.near.org/blog/shade-agents-the-first-truly-autonomous-ai-agents>
[^mpc]: near/mpc 3.20.0, 4 Dec 2026. <https://github.com/near/mpc/releases/tag/3.20.0>
[^phala]: Phala, "Phala November Detailed Incident Report", 23 Nov 2026. <https://phala.com/posts/phala-november-detailed-incident-report>
[^zodiac]: Zodiac, "Permission an AI agent", page last updated 13 Nov 2026. <https://docs.zodiac.eco/developers/roles/ai-agents>
[^slip]: SatoshiLabs, SLIP-0039. <https://github.com/satoshilabs/slips/blob/master/slip-0039.md>
[^tc]: Truth Collective. <https://www.truthcollective.foundation/>

