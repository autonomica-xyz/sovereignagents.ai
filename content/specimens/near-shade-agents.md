---
name: NEAR Shade Agents
kind: framework
by: NEAR
since: 2025
status: active
statusEvidence: shade-agent-framework repository pushed 14 Oct 2026 (GitHub API, 24 Nov 2026). NEAR MPC 3.20.0, which signs for Shade Agents, was released 4 Dec 2026.
level: 2
levelNote: Keys are held by a contract and an MPC network, never by a worker, and any number of attested workers can run. A contract owner can still change the approved code unless the contract is locked; L3 is reachable if it is.
ratings:
  privacy: { score: 2, note: "Workers run in TEEs and prove their code hash to the contract." }
  custody: { score: 2, note: "Signing is done by NEAR's MPC network for the agent contract; no single machine holds the key." }
  funding: { score: 0, note: "A framework; income depends on the agent built on it." }
  continuity: { score: 2, note: "Workers are interchangeable; losing one loses nothing." }
  independence: { score: 1, note: "Depends on one chain and one MPC network, and on whoever owns the contract." }
summary: NEAR's framework for agents whose keys live in a contract and an MPC network, with TEE workers that register by attestation.
lesson: The cleanest shipping pattern for custody and continuity. Sovereignty ends where the contract owner's rights begin.
technologies: [threshold-keys, confidential-computing]
assessed: 2026-12-21
sources:
  - { title: "Shade Agents", url: "https://www.near.org/blog/shade-agents-the-first-truly-autonomous-ai-agents", publisher: "NEAR" }
  - { title: "shade-agent-framework", url: "https://github.com/NearDeFi/shade-agent-framework", publisher: "GitHub" }
  - { title: "near/mpc changelog, 3.19.0", url: "https://github.com/near/mpc/blob/main/CHANGELOG.md", publisher: "GitHub", date: "2026-11-12" }
  - { title: "near/mpc 3.20.0", url: "https://github.com/near/mpc/releases/tag/3.20.0", publisher: "GitHub", date: "2026-12-04" }
  - { title: "UC Non-Interactive, Proactive, Threshold ECDSA", url: "https://eprint.iacr.org/2020/492", publisher: "IACR ePrint", date: "2020" }
  - { title: "TeeDAO: A Decentralized Autonomous Organization for Heterogeneous TEEs", url: "https://arxiv.org/abs/2606.04912", publisher: "arXiv", date: "2026-06-03" }
---

Each Shade Agent worker runs in a TEE, creates a fresh key at boot and registers its remote attestation with the agent's contract, which stores the expected code hash. The contract then asks NEAR's MPC network to sign transactions on many chains.[^near]

Because the key belongs to the contract, workers can come and go. Whoever controls the contract can still change which code it accepts.

Release 3.19.0 of the MPC network, published 12 November 2026, removed ECDSA presignatures in order to close a TEE-rollback share-leak path. A later 3.19.1 patch is testnet-only and does not change the contract. Release 3.20.0, published 4 December 2026, moves the MPC nodes onto dstack 0.6.5, removes kickout, accepts a new participant set on votes from a threshold of current participants rather than from every proposed participant, deletes old keyshares, and drops the default triple batch size from 64 to 16.[^mpc] The contract-owner path to L3 is unchanged.

## Two research questions for a contract-held key

**Shares age.** The MPC network holds the key as shares, and a share stolen long ago still counts. Canetti et al. (2020) give a threshold ECDSA protocol whose periodic refresh replaces every share while the public key stays the same; shares from before and after a refresh cannot be combined, which gives proactive security against an attacker who corrupts signers adaptively over time.[^canetti2] The 3.20.0 change that deletes old keyshares moves in the same direction.

**Who may change the committee.** TeeDAO (June 2026) couples BFT-ordered governance with distributed proactive secret sharing across heterogeneous TEEs, so that committee changes driven by attestation are reflected in secret recovery and resharing, against an adversary that compromises different nodes one after another. Its prototype combines COBRA's secret sharing with HotStuff on Intel SGX, TDX and Hygon CSV.[^teedao2] For a Shade Agent, the open question is the same one named above: whether the party who controls the contract can be replaced by a quorum of attested machines.

[^canetti2]: Canetti et al., "UC Non-Interactive, Proactive, Threshold ECDSA", IACR ePrint 2020/492. <https://eprint.iacr.org/2020/492>
[^teedao2]: Xu et al., "TeeDAO: A Decentralized Autonomous Organization for Heterogeneous TEEs", arXiv:2606.04912, 3 Jun 2026. <https://arxiv.org/abs/2606.04912>

[^near]: NEAR, "Shade Agents". <https://www.near.org/blog/shade-agents-the-first-truly-autonomous-ai-agents>
[^mpc]: near/mpc changelog, 3.19.0, 12 Nov 2026; release 3.20.0, 4 Dec 2026. <https://github.com/near/mpc/blob/main/CHANGELOG.md> <https://github.com/near/mpc/releases/tag/3.20.0>
