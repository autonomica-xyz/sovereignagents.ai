---
title: Threshold keys and on-chain key management
order: 2
summary: Splitting a key so that no single machine holds it, and putting the rules for releasing keys into a contract instead of an operator's server.
maturity: early
verdict: The building blocks are standardised and in production; combining them into one organism-held quorum across TEE vendors, with no human recovery, has not been done.
components:
  - { name: "FROST (RFC 9591)", what: "t-of-n Schnorr threshold signatures that look like ordinary signatures; fits Bitcoin Taproot and Nostr keys.", maturity: production, url: "https://www.rfc-editor.org/rfc/rfc9591" }
  - { name: "FROSTR", what: "Splits a Nostr secret key into FROST shares that co-sign over Nostr; the public key stays the same.", maturity: early, url: "https://frostr.org/" }
  - { name: "NEAR MPC / Chain Signatures", what: "A network of nodes that signs for NEAR contracts on many chains; used by Shade Agents.", maturity: production, url: "https://www.near.org/blog/shade-agents-the-first-truly-autonomous-ai-agents" }
  - { name: "dstack on-chain KMS", what: "Key-release policy for TEE apps held in a smart contract rather than by the cloud operator. Release v0.6.8, published 11 December 2026, adds post-quantum TLS (`X25519MLKEM768`) on the KMS and gateway and a per-app OS image allowlist; v0.6.7 (1 December 2026) measured the app key epoch.", maturity: early, url: "https://github.com/Dstack-TEE/dstack" }
  - { name: "Lit Chipotle", what: "On-chain key orchestration with a TEE root of trust. Keychain 2.4.1 (1 December 2026) requires agents to name the vaults they accept. The hosted Agent Keychain app was retired the same day.", maturity: early, url: "https://github.com/LIT-Protocol/chipotle" }
organs: [keys, memory, immune-system]
verified: 2026-12-17
sources:
  - { title: "Praxis", url: "https://arxiv.org/abs/2611.28552", publisher: "arXiv", date: "2026-11-21" }
  - { title: "Praxis witness-encryption implementation", url: "https://github.com/matthewdgreen/praxis-witness-encryption", publisher: "GitHub", date: "2026-11-24" }
  - { title: "David Tse on Bitcoin encryption scheme Praxis", url: "https://www.theblock.co/news/ecosystems/2026-12-09-david-tse-bitcoin-encryption-scheme-praxis-452558", publisher: "The Block", date: "2026-12-09" }
  - { title: "RFC 9591", url: "https://www.rfc-editor.org/rfc/rfc9591", publisher: "IETF", date: "2024-06" }
  - { title: "Shade Agents", url: "https://www.near.org/blog/shade-agents-the-first-truly-autonomous-ai-agents", publisher: "NEAR" }
  - { title: "near/mpc changelog, 3.19.0", url: "https://github.com/near/mpc/blob/main/CHANGELOG.md", publisher: "GitHub", date: "2026-11-12" }
  - { title: "near/mpc 3.20.0", url: "https://github.com/near/mpc/releases/tag/3.20.0", publisher: "GitHub", date: "2026-12-04" }
  - { title: "dstack v0.6.8", url: "https://github.com/Dstack-TEE/dstack/releases/tag/v0.6.8", publisher: "GitHub", date: "2026-12-11" }
  - { title: "Chipotle Keychain 2.4.1", url: "https://github.com/LIT-Protocol/chipotle/commit/f5a621e900", publisher: "GitHub", date: "2026-12-01" }
  - { title: "Chipotle PR #777, retires Agent Keychain", url: "https://github.com/LIT-Protocol/chipotle/pull/777", publisher: "GitHub", date: "2026-12-01" }
  - { title: "Phala November Detailed Incident Report", url: "https://phala.com/posts/phala-november-detailed-incident-report", publisher: "Phala", date: "2026-11-23" }
  - { title: "Sovereign Agent Framework: architecture", url: "https://framework.freysa.ai/sovereign-agents-framework/architecture", publisher: "Freysa" }
  - { title: "tlock: practical timelock encryption from threshold BLS", url: "https://eprint.iacr.org/2023/189", publisher: "IACR ePrint", date: "2023-02-13" }
  - { title: "drand/tlock", url: "https://github.com/drand/tlock", publisher: "GitHub" }
  - { title: "Programmers solve MIT's 20-year-old cryptographic puzzle", url: "https://www.csail.mit.edu/news/programmers-solve-mits-20-year-old-cryptographic-puzzle", publisher: "MIT CSAIL", date: "2019-04-29" }
  - { title: "Wiki: Timelock and timed-release escrow", url: "https://github.com/autonomica-xyz/sovereign-agents-research/blob/main/wiki/pages/timelock-escrow.md", publisher: "sovereign-agents-research", date: "2026-12-17" }
---

## What it is

A threshold scheme splits one secret into n shares so that any t of them can act and fewer than t learn nothing. FROST, standardised by the IETF as RFC 9591 in 2024, produces a single Schnorr signature from t signers; outsiders cannot tell that a quorum signed.[^frost] MPC networks such as NEAR's sign on behalf of smart contracts, so a contract can effectively own a Bitcoin or Ethereum key.

On-chain key management moves the decision "which code gets this key" from an operator's server into a contract whose rules are public and whose changes can be timelocked.

## Why it matters

A key held whole in one place can be seized from that place. NEAR's Shade Agents show the pattern: each TEE worker makes a fresh key at boot, proves its code hash to the agent's contract, and the contract requests signatures from the MPC network. Losing a worker loses nothing.[^near] Release 3.19.0 of that network, published 12 November 2026, removed ECDSA presignatures, closing a TEE-rollback share-leak path; a later 3.19.1 patch is testnet-only. Release 3.20.0, published 4 December 2026, moves the MPC nodes onto dstack 0.6.5, removes kickout, accepts a new participant set on votes from a threshold of current participants rather than from every proposed participant, deletes old keyshares, and drops the default triple batch size from 64 to 16.[^mpc]

The November 2026 Phala breach is the clearest evidence for on-chain policy. The attacker took the legacy KMS root key; apps "on the on-chain KMS" were listed as not affected, and Phala now recommends a KMS "whose release policy the host operator cannot change".[^phala]

Lit Protocol's Chipotle line is a different on-chain key-orchestration path, with a TEE root of trust. A 1 December 2026 commit labelled Keychain 2.4.1 requires agents to name the vaults they accept, and has the SDK verify AMD SEV-SNP endpoints. The same day, pull request #777 retired the hosted Agent Keychain app, leaving a recovery window; the Chipotle signing network itself was not removed.[^lit]

## Opening on a clock

A timelock keeps a secret closed until a set time and then opens it, with no hardware the agent holds and no person holding a share. tlock (eprint 2023/189) encrypts to a future round of the drand quicknet beacon; the League of Entropy's threshold signature on that round is the decryption key, and the network does not need to know the ciphertext exists. The latest tlock release is v1.2.0 (21 August 2024), and quicknet was still signing on 17 December 2026. After the round, anyone holding the ciphertext can decrypt it, so a published timelock ciphertext is a timed public reveal. tlock's documented way to keep the plaintext private afterwards is to wrap it first under an age passphrase, which adds a secret the agent must keep somewhere. Sequential time-lock puzzles need no committee and remain research: MIT's LCS35 puzzle, announced in 1999 and designed to take 35 years, was solved in three and a half years on an Intel Core i7-6700, as reported on 29 April 2019, and whoever keeps a puzzle's factors can open it at once. A committee reveal also depends on the committee continuing to publish.[^tlock]

## What is missing

- **Cross-vendor recovery.** Freysa's framework documentation specifies Shamir shares spread across TDX, SEV, Nitro and SGX that recover keys with no human intervention.[^freysa] We found no running implementation.
- **Who controls the contract.** A Shade Agent's contract owner can change the approved code hashes unless the contract is made immutable. The quorum is only as sovereign as whoever can amend its rules.


## Releasing a key to a statement

Witness encryption would lock a key to a condition (a payment, a proof, a chain height) with no committee or enclave that chooses to release it. It is research. Praxis (Tse, Vanjani and Vesely, arXiv 2611.28552, 21 November 2026) encrypts to one Groth16 verifier on BN254 and puts one ciphertext at 7.88 GiB at 100-bit security; the paper says encryption takes seconds on a laptop. An independent repository, on a 98-bit profile, wrote a 70.86 GiB ciphertext for a 32-byte message in about 47 minutes and had not finished decrypting it. A separate Bitcoin PIPEs design estimates ciphertexts of about 338 TB from a model, never stored. The setup holder is a new root: a retained trapdoor opens every ciphertext for that verifier key. David Tse told The Block on 9 December 2026 that cryptanalysis, peer review and an open library are still ahead.[^witness]

[^frost]: IETF RFC 9591. <https://www.rfc-editor.org/rfc/rfc9591>
[^near]: NEAR, "Shade Agents". <https://www.near.org/blog/shade-agents-the-first-truly-autonomous-ai-agents>
[^mpc]: near/mpc changelog, 3.19.0, 12 Nov 2026; release 3.20.0, 4 Dec 2026. <https://github.com/near/mpc/blob/main/CHANGELOG.md> <https://github.com/near/mpc/releases/tag/3.20.0>
[^lit]: LIT-Protocol/chipotle, commit f5a621e900 and PR #777, 1 Dec 2026. <https://github.com/LIT-Protocol/chipotle/commit/f5a621e900> <https://github.com/LIT-Protocol/chipotle/pull/777>
[^phala]: Phala, 23 Nov 2026. <https://phala.com/posts/phala-november-detailed-incident-report>
[^freysa]: Freysa, Sovereign Agent Framework architecture. <https://framework.freysa.ai/sovereign-agents-framework/architecture>
[^witness]: Praxis, arXiv 2611.28552 and eprint 2026/2971; praxis-witness-encryption repository (last push 24 Nov 2026); The Block interview with David Tse, 9 Dec 2026; Bitcoin PIPEs v2. <https://arxiv.org/abs/2611.28552> <https://github.com/matthewdgreen/praxis-witness-encryption> <https://www.theblock.co/news/ecosystems/2026-12-09-david-tse-bitcoin-encryption-scheme-praxis-452558> <https://www.allocinit.xyz/uploads/pipesv2.pdf>
[^tlock]: tlock, eprint 2023/189; drand/tlock README and releases; drand quicknet info, read 17 Dec 2026; MIT CSAIL, 29 Apr 2019; wiki: timelock and timed-release escrow, checked 17 Dec 2026. <https://eprint.iacr.org/2023/189> <https://github.com/drand/tlock> <https://www.csail.mit.edu/news/programmers-solve-mits-20-year-old-cryptographic-puzzle> <https://github.com/autonomica-xyz/sovereign-agents-research/blob/main/wiki/pages/timelock-escrow.md>
