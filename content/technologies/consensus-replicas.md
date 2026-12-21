---
title: Consensus among replicas
order: 16
summary: Getting several copies of a mind to agree on an action, or putting a quorum in front of a single driver. Peer agreement is research; a log-quorum prototype exists; identity as a quorum of replicas has not been published.
maturity: research
verdict: Papers describe how agent replicas might agree, and one prototype puts a policy quorum in front of a single driver. No published system makes the organism's identity itself a quorum of minds.
components:
  - { name: "LogAct", what: "A logged policy quorum in front of one driver. The log is the logical agent. Reference implementation v0.1.0 was tagged 1 October 2026.", maturity: experimental, url: "https://arxiv.org/abs/2604.07988" }
  - { name: "Replica agreement protocols", what: "Proposed ways for several agent copies to agree on an answer. Anand and Pappas (12 June 2026) is representative; no deployment count.", maturity: research, url: "https://arxiv.org/abs/2606.15024" }
organs: [brain, immune-system, keys]
verified: 2026-12-21
sources:
  - { title: "LogAct", url: "https://arxiv.org/abs/2604.07988", publisher: "arXiv", date: "2026-04-09" }
  - { title: "facebookresearch/logact, v0.1.0", url: "https://github.com/facebookresearch/logact", publisher: "GitHub", date: "2026-10-01" }
  - { title: "Resilient Consensus in Agentic AI", url: "https://arxiv.org/abs/2606.15024", publisher: "arXiv", date: "2026-06-12" }
  - { title: "PRIMUS", url: "https://arxiv.org/abs/2609.07910", publisher: "arXiv", date: "2026-09-07" }
  - { title: "Robust Multi-Agent LLMs under Byzantine Faults", url: "https://aclanthology.org/2026.emnlp-main.1960/", publisher: "EMNLP", date: "2026" }
  - { title: "SWARM+: Scalable and Resilient Multi-Agent Consensus for Decentralized Data-Aware Workload Management", url: "https://arxiv.org/abs/2603.19431", publisher: "arXiv", date: "2026" }
  - { title: "Right to History: A Sovereignty Kernel for Verifiable AI Agent Execution", url: "https://arxiv.org/abs/2602.20214", publisher: "arXiv", date: "2026" }
---

## What it is

Consensus among replicas is the idea that several copies of an agent should have to agree before the organism acts, or that the organism's identity should be the quorum itself. It is a different problem from [self-replication](/technology/self-replication/), which is about making a copy, and from [threshold keys](/technology/threshold-keys/), which is about splitting a signing secret rather than a mind.

Three shapes appear in the literature, and they are not equally mature.

## What exists

**Peer agreement on an answer** is research. Anand and Pappas, posted 12 June 2026, describe resilient consensus among agentic replicas.[^anand] PRIMUS (7 September 2026) does not do state-machine replication of an agent.[^primus] Related multi-agent work under Byzantine faults, including a 2026 EMNLP paper, has no published deployment count for an organism.[^sac]

**A log-quorum in front of one driver** has a prototype. LogAct (9 April 2026) puts voters in front of a single Driver and treats the log as the logical agent. A reference implementation, v0.1.0, was tagged 1 October 2026.[^logact] The paper's own figures, from the body rather than the abstract, are: an undefended Driver at 48.2% attack success, 81.4% utility and 6.7 seconds; a rule voter at 1.4% / 49.5% / 10.6 seconds; and a dual voter at 1.4% / 78.4% / 12.2 seconds. The design is explicit that two Drivers are unsafe, and that policy writes are admin-only. This is a quorum in front of one mind, not a replica identity.

**Identity as a quorum of replicas** is theory. No published instance was found. Systems sometimes compared to it — majority-voting swarms, committee protocols, social-consensus layers — coordinate agents or votes; they do not make one organism's key and memory a quorum of minds.

## What is missing

A running organism whose signature, memory and succession require agreement among independent replicas, with no single driver and no admin who can rewrite the policy, has not been published. The prototype that exists still has a human admin path and a single Driver.

## What classical theory promises

Resilient consensus has exact thresholds. For deterministic agents, agreement among N agents of which B misbehave is achievable in a complete communication graph if and only if N ≥ 3B + 1, and at least B + 1 rounds of message passing are needed for exact agreement. On arbitrary directed graphs the conditions become N ≥ 3B + 1 and B < κ/2, where κ measures the graph's connectivity.[^rc] An organism that wants its replicas to agree despite one faulty or captured body therefore needs at least four bodies, and a topology with enough independent paths between them.

## What LLM replicas actually do

Anand and Pappas framed agreement among LLM agents as a Byzantine consensus game and ran controlled experiments on complete and general graphs. Prompted LLM agents failed to reach agreement even in settings where classical theory guarantees that a convergent algorithm exists, and the failure persisted across temperatures and horizons. Wrapping the agents with classical resilient consensus filters improved agreement, with the benefit depending on how much robustness the topology already provided.[^rc] The practical reading is that agreement should come from the protocol around the models, not from asking the models to negotiate.

## Agreement through a log

LogAct turns each agent into a state machine over a shared log. Actions are written to the log before they execute, and separate voters can stop them beforehand; after a crash the agent recovers from the log. The log is a write-ahead log for the agent's effects, which makes the sequence of intended actions visible and replayable.[^logact2] For a replicated organism, a shared log is a natural meeting point: bodies can agree on the order of actions without agreeing on the reasoning behind them.

## Coordination at scale, and identity in a federation

SWARM+ coordinates workload placement across distributed machines through hierarchical multi-agent consensus. It scaled coordination to 990 distributed agents, took about 1 second per job selection at 110 agents, and kept over 97% job completion under distributed failures, with about 95% mean completion during correlated site outages.[^swarm] It is not a replicated mind, but it shows decentralised agreement among many agents surviving failures.

PRIMUS (September 2026) addresses federations of agents: who participated, whether they conformed, and who decides. It couples prime-power agent identities with BLS aggregate signatures to produce certificates that show which agents took part.[^primus2] Aggregated participation proofs are one building block for a quorum identity, where what matters is which bodies agreed.

## A verifiable record of what was done

"Right to History" (February 2026) formalises five invariants for a tamper-evident record of agent actions, append-only, complete, with integrity, boundary-enforcing and energy-conserving, and implements them in a Rust kernel called PunkGo, with a median action latency under 1.3 ms.[^rth] A record that replicas can check independently is what lets them notice that one of them has diverged.

[^rc]: Anand and Pappas, "Resilient Consensus in Agentic AI", arXiv:2606.15024, 12 Jun 2026. <https://arxiv.org/abs/2606.15024>
[^logact2]: "LogAct: Enabling Agentic Reliability via Shared Logs", arXiv:2604.07988, 2026. <https://arxiv.org/abs/2604.07988>
[^swarm]: "SWARM+: Scalable and Resilient Multi-Agent Consensus for Decentralized Data-Aware Workload Management", arXiv:2603.19431, 2026. <https://arxiv.org/abs/2603.19431>
[^primus2]: "PRIMUS: Identity, Governance, and Verification for Multi-Agent Federations", arXiv:2609.07910, 2026. <https://arxiv.org/abs/2609.07910>
[^rth]: "Right to History: A Sovereignty Kernel for Verifiable AI Agent Execution", arXiv:2602.20214, 2026. <https://arxiv.org/abs/2602.20214>

[^anand]: Anand and Pappas, "Resilient Consensus in Agentic AI", arXiv:2606.15024, 12 Jun 2026. <https://arxiv.org/abs/2606.15024>
[^primus]: Annapureddy, "PRIMUS", arXiv:2609.07910, 7 Sep 2026. <https://arxiv.org/abs/2609.07910>
[^sac]: Lee et al., "Robust Multi-Agent LLMs under Byzantine Faults", EMNLP 2026. <https://aclanthology.org/2026.emnlp-main.1960/>
[^logact]: Balakrishnan et al., "LogAct", arXiv:2604.07988, 9 Apr 2026; facebookresearch/logact v0.1.0, 1 Oct 2026. <https://arxiv.org/abs/2604.07988> <https://github.com/facebookresearch/logact>
