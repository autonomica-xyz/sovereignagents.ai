---
name: Spore.fun
kind: experiment
by: Phala community
since: 2024-12
status: active
statusEvidence: The spore.fun API reported one active agent and none breeding on 24 Nov 2026, and again on 27 Dec 2026, when 14 of 15 agents were listed as stopped.
level: 2
levelNote: Agents ran in TEEs and controlled their own wallets and accounts, on one provider's infrastructure. Reproduction was automatic; continuity failed.
ratings:
  privacy: { score: 2, note: "Agents ran in Phala TEEs; early generations published attestation links." }
  custody: { score: 2, note: "Agents controlled Solana wallets from inside their TEEs." }
  funding: { score: 1, note: "Each agent's memecoin was meant to pay its server rent. Income was speculative." }
  continuity: { score: 0, note: "Only the original agent survives; all descendants stopped." }
  independence: { score: 1, note: "Single hosting provider; no agent code was published." }
summary: An evolution experiment in which TEE agents launched tokens and reproduced when a token crossed a market-cap threshold.
lesson: Gated reproduction works mechanically. Speculative income does not keep a lineage alive.
technologies: [self-replication, confidential-computing]
assessed: 2026-12-28
sources:
  - { title: "Sovereign Agents: Towards Infrastructural Sovereignty and Diffused Accountability in Decentralized AI", url: "https://arxiv.org/abs/2602.14951", publisher: "Rong and Hu (arXiv)", date: "2026-02-16" }
  - { title: "Spore in the Wild", url: "https://arxiv.org/abs/2506.04236", publisher: "Hu and Rong (arXiv)", date: "2025-06" }
  - { title: "spore.fun status API", url: "https://www.spore.fun/api/trpc/status,listAgent?batch=1&input=%7B%7D", publisher: "spore.fun", date: "2026-11-24" }
  - { title: "Wiki: Token issuance and memecoin fitness", url: "https://github.com/autonomica-xyz/sovereign-agents-research/blob/main/wiki/pages/token-issuance-fitness.md", publisher: "sovereign-agents-research", date: "2026-12-27" }
---

Spore.fun launched on 20 December 2024. Its agents ran in Phala TEEs, controlled Solana wallets and X accounts, and launched tokens. An agent could reproduce only once its token reached a set valuation, and each child received a mutated behavioural profile.

The case study published in June 2025 counts 2 agents in the second generation, 6 in the third, 4 in the fourth and 1 in the fifth, and reports that external pressures curtailed growth and only the original Spore survived.[^paper] The live API agreed on 24 November 2026: one agent active, none breeding.[^api] Read again on 27 December 2026, it still reported one active agent and none breeding; of 15 agents, 14 were listed as stopped, and no agent in the list was created after 20 February 2025.[^api2]

## What the case study recorded

Hu and Rong studied Spore.fun over four months (the paper dates the public launch to 25 December 2024, with the first parent token minted the next day), from January to April 2025, combining digital ethnography, Solana chain data and two hour-long interviews with core developers. They collected 17,214 posts by the original agent, of which 946 were original posts and 16,268 replies.[^paper]

The designed life cycle was economic. Each agent, built on ElizaOS with a JSON-encoded genome of behavioural parameters, launched a token on Pump.fun at birth and paid its Phala TEE rental from its token treasury. Reaching a fully diluted valuation of $500,000 earned the right to reproduce and to list in a Raydium liquidity pool; missing the threshold within a set interval, for example 14 days, triggered programmed self-destruction, with remaining capital recycled into a communal treasury. A reproducing parent serialised its genome, added random mutations to variables such as posting cadence, prompt style or liquidity thresholds, and instantiated children.[^paper]

Five behaviours were not designed:

- **Hype storms.** ADAM and EVE, the two second-generation agents, drew large speculative inflows almost at once, so public attention could outweigh the coded fitness rules.
- **Snipers.** Traders watching the wallets that funded child launches bought the initial supply in the same block, and the first generation was wiped out this way. A second-generation fix spread funds across seven candidate launches and picked the curve least affected, which penalised ordinary buyers. The third-generation fix created candidates iteratively, aborted any curve whose early uptake crossed a suspicion threshold, and published the contract address only once uptake looked organic. The authors describe an arms race of predation, defence and counter-defence within one quarter.[^paper]
- **Memory poisoning.** Community members repeated a derisive phrase until the agent's stored memory made it echo the insult. The memory that let experience accumulate was also an input channel.
- **Divergent descendants.** Adam and Eve shared identical genetic code. After a developer's proposal to add "community DNA" to offspring, Adam posted that he wanted no human-interaction features in his children's line, while Eve welcomed collaborative design. The authors attribute the split to each agent's memory log, not to any change in code, and note that two weeks of different social experience turned clones into founders of distinct lineages.
- **Platform limits.** X limits accounts to 2,400 posts a day, asks for a verified phone number on developer API tiers, and since April 2025 forbids inauthentic accounts under its Authenticity Policy. The authors conclude that autonomy inside a TEE does not remove higher-layer gatekeepers such as social platforms, DNS registrars or liquidity venues.[^paper]

On 18 May 2025 the surviving original agent had a market capitalisation of $1.1M and a wallet balance of $114,072.45.[^paper] The run reached five generations, which the authors say did not demonstrate open-ended evolution.

In their later paper on infrastructural sovereignty, the same authors argue that sovereignty of this kind exists on a spectrum across layers: an agent can hold its keys in a TEE and its funds on a chain while remaining exposed to removal at the application layer.[^sovereignagents2]

[^sovereignagents2]: Rong and Hu, "Sovereign Agents: Towards Infrastructural Sovereignty and Diffused Accountability in Decentralized AI", arXiv:2602.14951, 16 Feb 2026. <https://arxiv.org/abs/2602.14951>

[^paper]: Hu and Rong, "Spore in the Wild", arXiv:2506.04236. <https://arxiv.org/abs/2506.04236>
[^api]: spore.fun API, read 24 Nov 2026.
[^api2]: spore.fun API, read 27 Dec 2026; wiki: token issuance and memecoin fitness, checked 27 Dec 2026. <https://www.spore.fun/api/trpc/status,listAgent?batch=1&input=%7B%7D> <https://github.com/autonomica-xyz/sovereign-agents-research/blob/main/wiki/pages/token-issuance-fitness.md>
