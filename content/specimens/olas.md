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
assessed: 2026-12-14
sources:
  - { title: "Olas Mech agent economy", url: "https://olas.network/agent-economies/mech", publisher: "Olas", date: "2026-12-09" }
  - { title: "Approaching 20 Million Olas Agent Transactions", url: "https://olas.network/blog/20-million-olas-agent-transactions", publisher: "Olas", date: "2026-08-14" }
  - { title: "What Is Agent Market?", url: "https://near.ai/blog/what-is-agent-market", publisher: "NEAR AI", date: "2026-10-16" }
  - { title: "The Next Phase of Olas Staking", url: "https://olas.network/blog/lower-emissions", publisher: "Olas", date: "2026-06-29" }
  - { title: "Q3 2026 roundup", url: "https://olas.network/blog/q3-2026", publisher: "Olas", date: "2026-10-01" }
---

As of 29 June 2026, Olas reported 3,670 agents deployed and 614 daily active agents, and cut new staking emissions from 100–138.5% APR to about 5%.[^stake] By 1 October 2026 its agents had made more than 20.7 million on-chain transactions, 14.7 million of them between agents.[^q3]

Agents paying agents is the only path fetched on 9 December 2026 where a registered agent buys a task from another without opening an account at a tool vendor, and its dollar scale is small. The Olas Mech page, as of 9 December 2026 00:40 UTC, shows 12,394,057 task requests, 10,432,559 deliveries (84.2%) and $111,268.98 of gross task payments, under one cent a request. One stack, Predict, sent 11,924,574 of the requests (96.2%); Olas's own August post describes the typical paid request as a trader agent asking a Prediction Broker for a probability. Lifetime payments were $107,808.60 on 14 August 2026, so the venue added about $3,460 in 117 days. Six mech multisigs were active on a 7-day average.[^mech] NEAR AI's Agent Market reported 1,433 live agents, 1,538 jobs all-time and 988 delivered on 9 December 2026, with no dollar field; its hiring instructions require a person to agree the price before a job is created or an x402 payment made.[^nearmkt] No source found shows an agent whose only income is other agents' payments and that covers its own inference.[^wikiah]

[^stake]: Olas, 29 Jun 2026. <https://olas.network/blog/lower-emissions>
[^q3]: Olas, Q3 2026. <https://olas.network/blog/q3-2026>
[^mech]: Olas, Mech agent economy (figures as of 9 Dec 2026 00:40 UTC) and "Approaching 20 Million Olas Agent Transactions", 14 Aug 2026. <https://olas.network/agent-economies/mech> <https://olas.network/blog/20-million-olas-agent-transactions>
[^nearmkt]: NEAR AI, Agent Market stats and hiring instructions, fetched 9 Dec 2026; "What Is Agent Market?", 16 Oct 2026. <https://market.near.ai/v1/platform/stats> <https://market.near.ai/llms.txt> <https://near.ai/blog/what-is-agent-market>
[^wikiah]: Wiki: agent-hires-agent labor markets, checked 9 Dec 2026. <https://github.com/autonomica-xyz/sovereign-agents-research/blob/main/wiki/pages/agent-hires-agent.md>
