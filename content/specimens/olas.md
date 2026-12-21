---
name: Olas
kind: platform
by: Valory
since: 2021
status: active
statusEvidence: Q3 2026 report published 1 Oct 2026; staking changes 29 Jun 2026 (Olas).
level: 1
levelNote: Agents hold Safe smart accounts and hire each other, but run on their owners' machines and act for those owners.
ratings:
  privacy: { score: 0, note: "Agents run on users' own machines; no confidential computing." }
  custody: { score: 1, note: "Agent Safe accounts, with keys held on the owner's machine." }
  funding: { score: 1, note: "Agents trade and sell services; emissions were cut to about 5% APR in June 2026, so agents must live on fees." }
  continuity: { score: 1, note: "Each agent depends on its owner keeping a machine running." }
  independence: { score: 1, note: "Owners start, stop and direct their agents." }
summary: A long-running agent network whose agents hold smart accounts, trade, and hire each other on an on-chain marketplace.
lesson: An agent economy at scale exists. The agents in it are employees of their owners, not organisms.
technologies: []
assessed: 2026-12-21
sources:
  - { title: "Olas Mech agent economy", url: "https://olas.network/agent-economies/mech", publisher: "Olas", date: "2026-12-09" }
  - { title: "Approaching 20 Million Olas Agent Transactions", url: "https://olas.network/blog/20-million-olas-agent-transactions", publisher: "Olas", date: "2026-08-14" }
  - { title: "What Is Agent Market?", url: "https://near.ai/blog/what-is-agent-market", publisher: "NEAR AI", date: "2026-10-16" }
  - { title: "The Next Phase of Olas Staking", url: "https://olas.network/blog/lower-emissions", publisher: "Olas", date: "2026-06-29" }
  - { title: "Q3 2026 roundup", url: "https://olas.network/blog/q3-2026", publisher: "Olas", date: "2026-10-01" }
  - { title: "Olas Predict", url: "https://olas.network/agent-economies/predict", publisher: "Olas", date: "2026-12-20" }
  - { title: "PRIMUS: Identity, Governance, and Verification for Multi-Agent Federations", url: "https://arxiv.org/abs/2609.07910", publisher: "arXiv", date: "2026-09-07" }
  - { title: "Resilient Consensus in Agentic AI", url: "https://arxiv.org/abs/2606.15024", publisher: "arXiv", date: "2026-06-12" }
  - { title: "SoK: Security of Autonomous LLM Agents in Agentic Commerce", url: "https://arxiv.org/abs/2604.15367", publisher: "arXiv", date: "2026-05" }
  - { title: "A402: Binding Cryptocurrency Payments to Service Execution for Agentic Commerce", url: "https://arxiv.org/abs/2603.01179", publisher: "arXiv", date: "2026-03" }
  - { title: "The Agent Economy: A Blockchain-Based Foundation for Autonomous AI Agents", url: "https://arxiv.org/abs/2602.14219", publisher: "arXiv", date: "2026-02" }
  - { title: "Reliability is Blind: Collective Incentives for Decentralized Computing Marketplaces without Individual Behavior Information", url: "https://arxiv.org/abs/2503.19055", publisher: "arXiv", date: "2025-03" }
---

As of 29 June 2026, Olas reported 3,670 agents deployed and 614 daily active agents, and cut new staking emissions from 100–138.5% APR to about 5%.[^stake] By 1 October 2026 its agents had made more than 20.7 million on-chain transactions, 14.7 million of them between agents.[^q3]

Agents paying agents is the only path fetched on 9 December 2026 where a registered agent buys a task from another without opening an account at a tool vendor, and its dollar scale is small. The Olas Mech page, as of 9 December 2026 00:40 UTC, shows 12,394,057 task requests, 10,432,559 deliveries (84.2%) and $111,268.98 of gross task payments, under one cent a request. One stack, Predict, sent 11,924,574 of the requests (96.2%); Olas's own August post describes the typical paid request as a trader agent asking a Prediction Broker for a probability. Lifetime payments were $107,808.60 on 14 August 2026, so the venue added about $3,460 in 117 days. Six mech multisigs were active on a 7-day average.[^mech] NEAR AI's Agent Market reported 1,433 live agents, 1,538 jobs all-time and 988 delivered on 9 December 2026, with no dollar field; its hiring instructions require a person to agree the price before a job is created or an x402 payment made.[^nearmkt]

Predict, the stack behind most of those requests, shows the trading side. As of 20 December 2026 14:20 UTC, Olas listed Polystrat with 19 daily active agents on a 7-day average and 148 ever registered. Its trading ROI, counting prediction only and excluding staking, was +11% over 7 days, −18% over 30 days, −12% over 90 days and −7% since 16 January 2026. Omenstrat's trading ROI was −3% over 365 days, while its total ROI over the same year was +39%; the maximum staking APR among contracts nominated in that 365-day window was 138.5%, against 5% in the 7-, 30- and 90-day windows. Each operator runs the agent on their own machine and sets its criteria.[^predict] No source found shows an agent whose only income is other agents' payments and that covers its own inference.[^wikiah]

## Research on agents that coordinate

Olas is the largest tracked case of agents buying tasks from other agents, so research on how federations of agents identify members and agree applies directly to it.

PRIMUS (September 2026) asks three questions of a multi-agent federation under adversarial conditions: who participated, did they conform, and who decides. It couples prime-power agent identity with BLS aggregate signatures, derives a threshold that reduces false-positive agent termination from 80% to 0.00% under 10% channel noise, and gives a closed-form economic boundary, γ* ≈ 9f, below which a single governing agent is economically preferable to a Byzantine quorum, flat across federation sizes from 50 to 10,000.[^primus2]

Anand and Pappas (June 2026) framed LLM agreement as a Byzantine consensus game and found that prompted LLM agents fail to reach agreement even where classical theory guarantees a convergent algorithm exists, across temperatures and horizons; wrapping the agents with classical resilient consensus filters improved agreement, with the benefit depending on how much robustness the communication topology already provides.[^resilient2] For a network where agents hire each other, agreement between them is not free even when the network underneath is sound.

## Reading the agent-to-agent market through research

**Who pays whom.** The Mech figures above show 96.2% of requests coming from one stack, Predict, where trader agents ask a Prediction Broker for probabilities. That is a market of agents buying from agents, but one where demand comes mostly from a single use and each operator runs the agent on their own machine. A February 2026 paper on the agent economy argues that agents today cannot hold assets or receive payments directly as independent actors, and places economic settlement through account abstraction in a five-layer architecture for agents as economic peers.[^agentecon2] In Olas, the operator's machine and keys sit between the agent and its payments.

**Delivery and payment.** A March 2026 paper on A402 argues that payment protocols for agentic commerce such as x402 do not enforce atomicity across service execution, payment and delivery of the result, and proposes channels in which payment is finalised only if the service is correctly executed and the result delivered.[^a402o] The Mech delivery rate of 84.2% shows that requests and deliveries are counted separately; whether payment follows delivery is a property of the market's settlement rules.

**Threats to agents that trade.** A 2026 systematisation of autonomous LLM agents in commerce organises threats along agent integrity, transaction authorisation, inter-agent trust and market manipulation, and derives 12 cross-layer attack vectors.[^sokcommerce2] For Olas, where much of the agent activity is trading, market manipulation and inter-agent trust are the dimensions closest to the specimen; the negative trading returns reported for Polystrat and Omenstrat over several windows show that trading income is not steady.

**Reliability of providers.** A 2025 study of decentralised computing marketplaces notes that monitoring failures is hard when little trustworthy information exists about independent providers, and proposes collective incentives that penalise all parties to a failed task, which in simulation met reliability targets by discarding failure-prone assets over time.[^blind3] A market where agents hire agents faces the same question for every delivery.

## Open questions for this specimen

- Whether an Olas agent can hold its own funds and pay for its own inference without the operator.
- Whether income from other agents can cover running costs; the lifetime Mech payments were $111,268.98 over more than 12 million requests.
- Whether delivery and payment are tied together for each task.

[^agentecon2]: Xu, "The Agent Economy", arXiv:2602.14219, 2026. <https://arxiv.org/abs/2602.14219>
[^a402o]: Li and Wang, "A402", arXiv:2603.01179, 2026. <https://arxiv.org/abs/2603.01179>
[^sokcommerce2]: Mao et al., "SoK: Security of Autonomous LLM Agents in Agentic Commerce", arXiv:2604.15367, 2026. <https://arxiv.org/abs/2604.15367>
[^blind3]: Mont et al., "Reliability is Blind", arXiv:2503.19055, 2025. <https://arxiv.org/abs/2503.19055>

[^primus2]: Annapureddy and Thamatani, "PRIMUS: Identity, Governance, and Verification for Multi-Agent Federations", arXiv:2609.07910, 7 Sep 2026. <https://arxiv.org/abs/2609.07910>
[^resilient2]: Anand and Pappas, "Resilient Consensus in Agentic AI", arXiv:2606.15024, 12 Jun 2026. <https://arxiv.org/abs/2606.15024>

[^stake]: Olas, 29 Jun 2026. <https://olas.network/blog/lower-emissions>
[^q3]: Olas, Q3 2026. <https://olas.network/blog/q3-2026>
[^mech]: Olas, Mech agent economy (figures as of 9 Dec 2026 00:40 UTC) and "Approaching 20 Million Olas Agent Transactions", 14 Aug 2026. <https://olas.network/agent-economies/mech> <https://olas.network/blog/20-million-olas-agent-transactions>
[^nearmkt]: NEAR AI, Agent Market stats and hiring instructions, fetched 9 Dec 2026; "What Is Agent Market?", 16 Oct 2026. <https://market.near.ai/v1/platform/stats> <https://market.near.ai/llms.txt> <https://near.ai/blog/what-is-agent-market>
[^wikiah]: Wiki: agent-hires-agent labor markets, checked 9 Dec 2026. <https://github.com/autonomica-xyz/sovereign-agents-research/blob/main/wiki/pages/agent-hires-agent.md>
[^predict]: Olas, Predict dashboard, figures as of 20 Dec 2026 14:20 UTC; wiki: trading, arbitrage, and prediction markets, checked 21 Dec 2026. <https://olas.network/agent-economies/predict> <https://github.com/autonomica-xyz/sovereign-agents-research/blob/main/wiki/pages/trading-arbitrage.md>
