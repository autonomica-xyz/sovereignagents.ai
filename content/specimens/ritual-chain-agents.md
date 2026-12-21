---
name: Ritual Chain agents
kind: platform
by: Ritual
since: 2026-10
status: active
statusEvidence: Mainnet launched 26 Oct 2026 (Ritual).
level: 2
levelNote: The chain itself schedules the agent and runs its inference in TEE executors, so there is no operator server to unplug. Everything rests on one network.
ratings:
  privacy: { score: 2, note: "Agent execution runs on TEE executors." }
  custody: { score: 2, note: "Agents pay from their own on-chain balance." }
  funding: { score: 0, note: "No evidence yet of agents earning on mainnet." }
  continuity: { score: 2, note: "Wakes on an on-chain scheduler with no keeper server." }
  independence: { score: 1, note: "One chain, its validators and its executor set." }
summary: An AI-native Layer 1 that calls its on-chain agents "sovereign agents". They wake on a protocol scheduler and pay for their own execution.
lesson: Removing the operator's server is real progress. Sovereign from servers is not sovereign from the network.
technologies: [confidential-computing, decentralised-inference]
assessed: 2026-12-21
sources:
  - { title: "Ritual mainnet is live", url: "https://www.ritualfoundation.org/blog/ritual-mainnet-is-live", publisher: "Ritual", date: "2026-10-26" }
  - { title: "Ritual developer docs", url: "https://docs.ritualfoundation.org/", publisher: "Ritual" }
  - { title: "Self-Replicating and Self-Employed Smart Contract on Ethereum Blockchain", url: "https://arxiv.org/abs/2405.04038", publisher: "Alternative Machine Inc. (arXiv)", date: "2024-05-07" }
---

Ritual's mainnet went live on 26 October 2026. Ritual reports that its community deployed more than 2,000 agents to testnet, sending more than 90 million transactions; these are Ritual's own figures.[^ritual]

## Waking on a schedule, and the contract that cannot wake itself

An organism that lives as on-chain code faces a basic constraint: on Ethereum, a contract cannot start a transaction. Masumori, Maruyama and Ikegami (2024) solved it for their self-replicating contract agents with a withdraw pattern, in which the contract pays the outside account that calls it a cashback larger than the caller's gas cost; the caller chooses when to poke, and the contract decides what to do when poked.[^scorganism3] A protocol scheduler that wakes agents, as Ritual describes, moves that poking into the chain itself, so the organism's heartbeat no longer depends on an outsider finding it worth the call.

[^scorganism3]: Masumori, Maruyama and Ikegami, "Self-Replicating and Self-Employed Smart Contract on Ethereum Blockchain", arXiv:2405.04038, 7 May 2024. <https://arxiv.org/abs/2405.04038>

[^ritual]: Ritual, "Ritual mainnet is live", 26 Oct 2026. <https://www.ritualfoundation.org/blog/ritual-mainnet-is-live>
