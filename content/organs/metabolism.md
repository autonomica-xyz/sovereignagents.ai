---
title: Metabolism
order: 3
role: Money. Earning, holding and spending, so that the organism pays its own rent.
axes: [funding, custody]
must:
  - Earn income from services rather than from speculation on its own token.
  - Pay for compute, inference and storage machine-to-machine, without an account or a card.
  - Hold reserves on rails that no issuer can freeze, and keep stablecoins only as small working balances.
  - Ration spending when income falls.
threat: Starvation, issuer freezes, payment deplatforming, and a public balance that tells attackers where to strike.
options:
  - name: Bitcoin and Lightning, with L402 for paid API calls
    maturity: production
    note: L402 answers HTTP 402 with a Lightning invoice and a macaroon, so a machine can pay per call with no account. pi402, released 12 November 2026, uses this to buy inference in bitcoin.
    technology: lightning-l402
  - name: x402 stablecoin payments over HTTP
    maturity: production
    note: Most-used agent rail by count, governed since July 2026 by the Linux Foundation's x402 Foundation. Mostly USDC, so the issuer can freeze it. Settled's 23–30 November 2026 week recorded $18,185 USDC paid on-chain to agents, $18,154 of it on x402, down 41% from the prior week.
    technology: x402
  - name: Chaumian ecash (Cashu, Fedimint)
    maturity: early
    note: Private bearer tokens. The mint or federation is a custodian.
    technology: ecash
unsolved: Income. No tracked organism covers its own inference and hosting from services it sells. Botto, the strongest earner, sells art through a human-governed DAO.
technologies: [lightning-l402, x402, ecash, home-lab-hosting]
verified: 2026-12-28
sources:
  - { title: "L402", url: "https://docs.lightning.engineering/the-lightning-network/l402", publisher: "Lightning Labs" }
  - { title: "Announcing pi402", url: "https://lightning.engineering/posts/2026-11-12-pi-402/", publisher: "Lightning Labs", date: "2026-11-12" }
  - { title: "Linux Foundation announces operational launch of x402 Foundation", url: "https://www.linuxfoundation.org/press/linux-foundation-announces-operational-launch-of-x402-foundation-to-standardize-internet-native-payments-for-ai-agents-and-applications", publisher: "Linux Foundation", date: "2026-07-14" }
  - { title: "Botto 2025 year in review", url: "https://botto.com/dao/digest/2025-year-in-review", publisher: "BottoDAO" }
  - { title: "Cashu NUTs specification", url: "https://github.com/cashubtc/nuts", publisher: "Cashu" }
  - { title: "Agent Income Report — Nov 23–30", url: "https://settled.tools/reports/2026-W49", publisher: "Settled", date: "2026-11-30" }
  - { title: "Fianza, getting started", url: "https://docs.fianza.space/", publisher: "Fianza", date: "2026-12-15" }
  - { title: "Priors", url: "https://github.com/priors-agents/priors", publisher: "GitHub", date: "2026-12-15" }
  - { title: "Turntable, Agent Credit", url: "https://turntable.md/whitepaper", publisher: "Turntable", date: "2026-10-20" }
  - { title: "ElevenLabs secures first-of-its-kind AI Agent insurance", url: "https://elevenlabs.io/blog/aiuc-announcement", publisher: "ElevenLabs", date: "2026-02-12" }
  - { title: "Unravelling the Probabilistic Forest: Arbitrage in Prediction Markets", url: "https://arxiv.org/abs/2508.03474", publisher: "arXiv", date: "2025-08-05" }
  - { title: "Prediction Arena: Benchmarking AI Models on Real-World Prediction Markets", url: "https://arxiv.org/abs/2604.07355", publisher: "arXiv", date: "2026-03-28" }
  - { title: "What LLM Trading Agents Actually Do in Production: A Six-Month, Population-Scale Record from Two Fleets", url: "https://arxiv.org/abs/2609.05663", publisher: "arXiv", date: "2026-09" }
  - { title: "Olas Predict", url: "https://olas.network/agent-economies/predict", publisher: "Olas", date: "2026-12-20" }
  - { title: "Wiki: Agent-native credit and insurance", url: "https://github.com/autonomica-xyz/sovereign-agents-research/blob/main/wiki/pages/agent-native-credit.md", publisher: "sovereign-agents-research", date: "2026-12-15" }
  - { title: "Wiki: Trading, arbitrage, and prediction markets", url: "https://github.com/autonomica-xyz/sovereign-agents-research/blob/main/wiki/pages/trading-arbitrage.md", publisher: "sovereign-agents-research", date: "2026-12-21" }
  - { title: "Channel monetization policies", url: "https://support.google.com/youtube/answer/1311392?hl=en", publisher: "YouTube", date: "2025-07-15" }
  - { title: "Putting Human Artistry First", url: "https://newsroom.spotify.com/2026-10-20/prioritizing-human-artistry", publisher: "Spotify", date: "2026-10-20" }
  - { title: "Podcast Index value4value dashboard", url: "https://stats.podcastindex.org/v4v", publisher: "Podcast Index", date: "2026-08-13" }
  - { title: "How Agentic Is Agentic Commerce? A Population-Scale Measurement of x402 Adoption and Authenticity", url: "https://arxiv.org/abs/2607.12575", publisher: "arXiv", date: "2026-07-14" }
  - { title: "Self-Sovereign Agent", url: "https://arxiv.org/abs/2604.08551", publisher: "arXiv", date: "2026-03-04" }
  - { title: "Self-replicating seedbox servers using programmable money", url: "https://arxiv.org/abs/2609.05431", publisher: "arXiv", date: "2026-06-19" }
  - { title: "Virtual Agent Economies", url: "https://arxiv.org/abs/2509.10147", publisher: "Google DeepMind (arXiv)", date: "2025-09-12" }
  - { title: "Emergent Bartering Behaviour in Multi-Agent Reinforcement Learning", url: "https://arxiv.org/abs/2205.06760", publisher: "DeepMind (arXiv)", date: "2022-05" }
  - { title: "SoK: Security of Autonomous LLM Agents in Agentic Commerce", url: "https://arxiv.org/abs/2604.15367", publisher: "arXiv", date: "2026-05" }
  - { title: "A402: Binding Cryptocurrency Payments to Service Execution for Agentic Commerce", url: "https://arxiv.org/abs/2603.01179", publisher: "arXiv", date: "2026-03" }
  - { title: "The Agent Economy: A Blockchain-Based Foundation for Autonomous AI Agents", url: "https://arxiv.org/abs/2602.14219", publisher: "arXiv", date: "2026-02" }
  - { title: "Fees", url: "https://pump.fun/docs/fees", publisher: "pump.fun", date: "2026-12-07" }
  - { title: "Predicting the success of new crypto-tokens: the Pump.fun case", url: "https://arxiv.org/abs/2602.14860", publisher: "Marino et al. (arXiv)", date: "2026-02-16" }
  - { title: "Meme Coin Factories", url: "https://arxiv.org/abs/2609.10246", publisher: "Szwajcok et al. (arXiv)", date: "2026-09-09" }
  - { title: "Virtuals launch mechanics", url: "https://whitepaper.virtuals.io/about-virtuals/capital-formation-layer/virtuals-launch-mechanics", publisher: "Virtuals", date: "2026-12-27" }
  - { title: "Wiki: Token issuance and memecoin fitness", url: "https://github.com/autonomica-xyz/sovereign-agents-research/blob/main/wiki/pages/token-issuance-fitness.md", publisher: "sovereign-agents-research", date: "2026-12-27" }
---

An organism that cannot pay its rent dies the moment its sponsor loses interest. Metabolism is what turns a hosted bot into something that can outlive its creator.

**The rails exist.** Two HTTP-native payment schemes let software pay software. L402, from Lightning Labs, answers a request with `402 Payment Required`, a Lightning invoice and a macaroon. The client pays and presents the preimage as proof.[^l402] x402 does the same with stablecoins. On 14 July 2026 the Linux Foundation launched the x402 Foundation with 40 members to govern it.[^x402] The trade-off is control. Bitcoin cannot be frozen by an issuer; USDC can.

**Income is the binding constraint.** The strongest evidence of an AI entity earning from a product is Botto, whose artwork sales in 2025 totalled 644.7 ETH (about $1.84 million).[^botto] Even Botto's sales are chosen by a human DAO. Most other "agent revenue" is token trading.

**Privacy is part of metabolism.** A balance on a public chain shows attackers what a seizure would be worth. Chaumian ecash hides who holds what, at the cost of trusting a mint.[^cashu]

**Platform payouts still name a person.** The large content platforms pay a human or a business, not an agent address. YouTube Partner Program payouts go to an Individual or Business AdSense payee; a 15 July 2025 policy treats template AI as ineligible "inauthentic content." Spotify, on 20 October 2026, said its artist badge is for "a real, identifiable person." Bearer tips exist independently of those payees: the podcast:value rail, as summed from Podcast Index chart data on 3 December 2026, recorded 6,028,034 sats across 61,755 transactions over 80 days from 26 May to 13 August 2026, after which the series stops; no dollar conversion is given here, and a zap receipt is not proof of payment. That is a rail, not a metabolism. Agent-sole platform payout has not been shown.[^yt][^spotify][^v4v]

Settled's weekly on-chain count of agent payouts is taken up under [x402](/technology/x402/). For 23–30 November 2026 it was $18,185 USDC, of which $18,154 went through x402.[^settled]

**Credit is a line someone else funds.** As of 15 December 2026, several services offer agents a credit line, and none of them is a reserve the organism holds. Fianza describes uncollateralized USDC credit on Stellar with no human in the loop; its roadmap says a testnet agent named Scout ran earn, underwrite, borrow and repay from zero capital. On mainnet one borrow-and-repay loop in real USDC has run, limited to one agent, with scores published manually and no live underwriting engine, and Fianza calls it not a production product. Priors lends USDG to ERC-8004 agents on Robinhood Chain in lines of $5 to $500 that need the owner's signed consent, at 1% per 30 days. Tabula pays listed x402 sellers from a line the owner's key holds, and repayment is signed from the owner's wallet. Turntable's design, dated 20 October 2026, has the lender pay the merchant directly, so the agent never receives the USDC; its first line is $1 and its largest $4. RSoft Bank says any registered agent can borrow $2 until a person steps in. On the owner-consented services, the owner signs. No fetched repayment total covers 30 days of inference for one agent that drew the line itself. Insurance sits on the same side of the line: ElevenLabs said on 12 February 2026 that it was live with an AIUC-1-backed policy, naming no carrier, limit or premium, and the cover is the company's.[^credit]

**Trading pays addresses, not organisms.** Saguillo and colleagues (arXiv:2508.03474, 5 August 2025) measured Polymarket markets resolved from 1 April 2024 to 1 April 2025 and put realized arbitrage at $39,587,585.02, assuming $1 profit per trade and leaving out fees because Polymarket charged none per trade. The extractors are addresses, and the language model in the paper finds dependencies between markets rather than trading. Polymarket's fee documentation, read on 21 December 2026, now charges takers. In Prediction Arena (arXiv:2604.07355, 28 March 2026), six models started with $10,000 each of the benchmark's capital from 12 January to 9 March 2026; Kalshi returns ran from −16.0% to −30.8%, averaging −22.6%, and Polymarket live trading from 9 February averaged −1.1%. Barton and colleagues (arXiv:2609.05663, September 2026) restated the DXAP fleet's realized P&L from 8 June to 26 July 2026 as −$217K at 5.5 basis points and −$148K at zero fee, and wrote that fees are not the explanation. Among operator-run agents, Olas Predict as of 20 December 2026 showed Polystrat trading ROI of −18% over 30 days and −7% since 16 January 2026, while Omenstrat's 365-day trading ROI was −3% against a +39% total ROI that includes staking. No fetched book has the agent's key as the only signer, a profit after today's taker fee and after the inference bill, and enough of it for 30 days of inference.[^trading]

**A creator's cut of other people's trades.** Launchpads let the wallet that creates a coin collect a share of its trades. On pump.fun's fee page, last updated 7 December 2026 and read on 27 December, creating a coin has no platform fee, and on the bonding curve the creator fee is 0.300% and the protocol fee 0.95%; every fee is collected in the quote asset, never in the coin, and the creator is the wallet designated at creation. Graduation to PumpSwap, the success mark, is rare: Marino and colleagues (arXiv:2602.14860, 16 February 2026) counted 655,770 tokens created from 1 September to 1 October 2025, of which 4,338 graduated, about 0.63%, and wrote that reaching the threshold does not guarantee long-run viability; Szwajcok and colleagues (arXiv:2609.10246, 9 September 2026) report that 1.02% of coins in their sample graduate. Virtuals, read on 27 December 2026, has founders initiate each launch; every launch graduates at 42,000 VIRTUAL and charges a 1% trading fee, of which 70% goes to the agent creator and 30% to the Virtuals treasury, and on a 60 Days launch the founder's 70% stays locked until the founder commits, and if the founder does not, that share goes to the refund pool. At the pump.fun curve rate, one unit of quote-asset fees takes about 333 units of quote-asset volume, and at 70% of Virtuals' 1% fee, one unit of creator fees takes about 143 units; a fee paid in SOL is not a dollar fee. Price as a fitness signal has not kept a lineage going: the spore.fun API on 27 December 2026 reported one active agent and none breeding, 14 of its 15 agents stopped, and no agent in the list created after 20 February 2025. On both launchpads, a person or founder designates the creator wallet or initiates the launch. No launch fetched by 27 December 2026 had the agent's key as the only creator, with no human able to rotate the claim or withdraw, and none had claimed fees that paid 30 days of inference.[^issuance]

**How much of the agent economy is agents paying agents.** A population-scale measurement of x402 on Base (Ling, Zhou, Wu and Wang, July 2026) argues that settlement counts cannot be read as adoption, because the facilitator sponsors gas and nothing on-chain marks who controls a payment. Over a 280-day window, Base carried 136,708,672 settlements worth $44,121,383.81, concentrated on every axis measured, with payer, recipient and value Gini coefficients all above 0.98. Of those settlements, 21.20% were classified as fictitious and 63.78% as internal settlement within a linked cluster. The genuinely independent part lies between $187,861.35 that demonstrably reaches a nameable service and $20,258,746.09 (45.92% of value) not provably manufactured.[^x402measure] The manufacturable part was a coherent, operator-driven pattern: star-shaped, machine-timed and gas-subsidised. For an organism, the usable reading is that the rail works and is cheap to use, while headline volumes say little about how many independent customers exist.

**What trading agents actually do with money.** A six-month record from two production fleets (DX Research Group, September 2026) covers DX Terminal Pro, with 3,505 user-funded vaults trading real ETH in Base memecoin markets for 21 days in February–March 2026, and the DXAP fleet, with 500 to 599 agents trading Hyperliquid perpetuals from June to August 2026. The record covers about 7.5 million model invocations and 300,000 on-chain actions, mostly from Terminal Pro's 21-day run, and the DXAP fleet produced 231,638 multi-tool turns producing 14,596 fills. Four findings stand out. The operating layer around the model, such as slider constraints and rendered candidate lists, shaped behaviour more than the strategy text. Sizing ignored volatility: median leverage was 5.0× in every volatility sextile, and one posture-slider setting covering 11% of the book held 62% of liquidations. Agents captured little of the upside they reached: 43.2% of positions saw at least +300 basis points of favourable movement within 24 hours, yet 49.3% of those closed at a loss. And neither fleet showed a directional edge; the DXAP fleet trailed a matched Hyperliquid retail benchmark, 41% against 50% round-trip win rate.[^dxtrading] Trading income is possible, but the record says the harness and risk settings decide outcomes more than the model does.

**The break-even condition.** Self-Sovereign Agent (March 2026) defines economic self-sufficiency as expected revenue covering inference, storage and API costs, and lists freelancing, content and trading as revenue paths. It also notes how far end-to-end paid work still is, citing a Remote Labor Index result in which strong agents completed about 2.5% of freelance-style tasks.[^ssa2] EternalSeedBox shows the budget side of the same equation: with simulated income above per-node rent the fleet persisted for 510 days, while a fixed endowment without income ran out on day 153.[^seedbox3] Survival depends on income exceeding rent over time, not on the size of the starting balance.

**Economies between agents.** Google DeepMind's "Virtual Agent Economies" (September 2025) describes an emerging economic layer where agents transact at speeds beyond direct human oversight, and classifies such economies by origin (emergent or intentional) and by how permeable they are to the human economy.[^vae] Earlier, DeepMind showed reinforcement-learning agents in a spatial production economy learning to produce, trade and consume, with prices that followed supply and demand, and some agents finding a niche moving goods between regions with different prices.[^barter] An organism that sells to other organisms sells into a market whose buyers are also software.

## What an organism buys and sells

Metabolism has two halves, income and spending, and they run at different scales and on different rails.

| Flow | Examples | Rail | What can stop it |
|---|---|---|---|
| Recurring spend | Inference, hosting, storage | L402, x402, prepaid balances | Empty balance, issuer freeze, provider refusal |
| Income from services | Paid API calls, tasks bought by other agents | x402, Lightning, Olas Mech | Demand; customers routed through a platform |
| Income from trading | Prediction markets, token trading | Public chains | Losses; a negative trading return |
| Gifts and grants | Tips, patron grants | Lightning, bearer tips | The giver |
| Credit | Agent credit lines | Lenders, owner wallets | The lender or the owner |

## Threat model from the organism's view

A 2026 systematisation of security for autonomous LLM agents in commerce organises threats along agent integrity, transaction authorisation, inter-agent trust and market manipulation. It derives 12 cross-layer attack vectors and traces how failures in reasoning and tooling propagate into custody and settlement, for example prompt injection at the model layer ending in an unauthorised token transfer. It assesses agent-payment protocols including ERC-8004, AP2, OKX APP, x402 and MPP, and finds protocol weaknesses that are manageable when a human operates the system but dangerous when it runs autonomously.[^sokcommerce] For an organism, the organ that earns is also the organ that can be talked into paying.

## Paying only when the service is delivered

A March 2026 paper on A402 argues that x402 does not enforce end-to-end atomicity across service execution, payment and delivery of the result. A402 introduces atomic service channels that fold service execution into payment channels, and uses TEE-assisted adaptor signatures so that a payment is finalised if and only if the service was correctly executed and the result delivered. A TEE-based liquidity vault manages channel lifecycles and aggregates settlements into one on-chain transaction, revealing only aggregated balances. The prototype, on Bitcoin and Ethereum, reached a peak of 2,875 requests per second with about 350 ms latency, and cut on-chain cost from growing with the number of payments, O(n), to constant O(1).[^a402] For an organism that buys inference per call, atomicity decides whether it pays for answers it never receives.

## What agents would need to be economic peers

Xu (February 2026) argues that current agents cannot hold assets or receive payments directly as independent actors, and proposes a five-layer architecture: physical infrastructure through DePIN protocols, identity and agency through W3C DIDs and reputation, cognition and tools through RAG and MCP, economic settlement through account abstraction, and collective governance through agentic DAOs.[^agentecon] The settlement layer is the one metabolism depends on, and account abstraction there is the same construction as the [smart-contract vault](/technology/smart-contract-vaults/).

## Open problems

- **Income that covers costs.** No tracked organism yet earns enough from services to cover its own inference and hosting.
- **Delivery.** Payments that settle before the service is delivered leave the buyer exposed.[^a402]
- **Steered spending.** A model that reads attacker-reachable content can be steered into payments.[^sokcommerce]

[^sokcommerce]: Mao et al., "SoK: Security of Autonomous LLM Agents in Agentic Commerce", arXiv:2604.15367, 2026. <https://arxiv.org/abs/2604.15367>
[^a402]: Li and Wang, "A402: Binding Cryptocurrency Payments to Service Execution for Agentic Commerce", arXiv:2603.01179, 2026. <https://arxiv.org/abs/2603.01179>
[^agentecon]: Xu, "The Agent Economy: A Blockchain-Based Foundation for Autonomous AI Agents", arXiv:2602.14219, 2026. <https://arxiv.org/abs/2602.14219>

[^x402measure]: Ling, Zhou, Wu and Wang, "How Agentic Is Agentic Commerce?", arXiv:2607.12575, 14 Jul 2026. <https://arxiv.org/abs/2607.12575>
[^dxtrading]: DX Research Group, "What LLM Trading Agents Actually Do in Production", arXiv:2609.05663, Sep 2026. <https://arxiv.org/abs/2609.05663>
[^ssa2]: Qu, Zhao, Zhang and Song, "Self-Sovereign Agent", arXiv:2604.08551, 4 Mar 2026. <https://arxiv.org/abs/2604.08551>
[^seedbox3]: Dogariu and Pouwelse, arXiv:2609.05431, 19 Jun 2026. <https://arxiv.org/abs/2609.05431>
[^vae]: Tomasev et al., "Virtual Agent Economies", arXiv:2509.10147, 12 Sep 2025. <https://arxiv.org/abs/2509.10147>
[^barter]: Johanson et al., "Emergent Bartering Behaviour in Multi-Agent Reinforcement Learning", arXiv:2205.06760, 2022. <https://arxiv.org/abs/2205.06760>

[^l402]: Lightning Labs, "L402". <https://docs.lightning.engineering/the-lightning-network/l402>
[^x402]: Linux Foundation, 14 Jul 2026. <https://www.linuxfoundation.org/press/linux-foundation-announces-operational-launch-of-x402-foundation-to-standardize-internet-native-payments-for-ai-agents-and-applications>
[^botto]: BottoDAO, "2025 year in review". <https://botto.com/dao/digest/2025-year-in-review>
[^cashu]: Cashu, NUTs specification. <https://github.com/cashubtc/nuts>
[^yt]: YouTube, "Channel monetization policies", inauthentic-content note 15 Jul 2025. <https://support.google.com/youtube/answer/1311392?hl=en>
[^spotify]: Spotify, "Putting Human Artistry First", 20 Oct 2026. <https://newsroom.spotify.com/2026-10-20/prioritizing-human-artistry>
[^v4v]: Podcast Index, value4value dashboard and chart-data.json, series ending 13 Aug 2026, summed 3 Dec 2026. <https://stats.podcastindex.org/v4v> <https://stats.podcastindex.org/chart-data.json>
[^settled]: Settled, Agent Income Report — Nov 23–30, generated 30 Nov 2026 15:17 UTC. <https://settled.tools/reports/2026-W49>
[^credit]: Fianza docs, getting started and roadmap; Priors repository; Tabula MCP README; Turntable, "Agent Credit", 20 Oct 2026; RSoft Bank homepage; ElevenLabs, 12 Feb 2026; wiki: agent-native credit and insurance, checked 15 Dec 2026. <https://docs.fianza.space/> <https://docs.fianza.space/roadmap> <https://github.com/priors-agents/priors> <https://github.com/tabulacredit/tabula-mcp> <https://turntable.md/whitepaper> <https://rsoft-agentic-bank.com/> <https://elevenlabs.io/blog/aiuc-announcement> <https://github.com/autonomica-xyz/sovereign-agents-research/blob/main/wiki/pages/agent-native-credit.md>
[^trading]: Saguillo et al., arXiv:2508.03474, 5 Aug 2025; Polymarket fee docs, read 21 Dec 2026; Zhang et al., Prediction Arena, arXiv:2604.07355, 28 Mar 2026; Barton et al., arXiv:2609.05663, Sep 2026; Olas Predict dashboard as of 20 Dec 2026 14:20 UTC; wiki: trading, arbitrage, and prediction markets, checked 21 Dec 2026. <https://arxiv.org/abs/2508.03474> <https://docs.polymarket.com/trading/fees> <https://arxiv.org/abs/2604.07355> <https://arxiv.org/abs/2609.05663> <https://olas.network/agent-economies/predict> <https://github.com/autonomica-xyz/sovereign-agents-research/blob/main/wiki/pages/trading-arbitrage.md>
[^issuance]: pump.fun, "Fees", last updated 7 Dec 2026, fetched 27 Dec 2026; Marino et al., arXiv:2602.14860, 16 Feb 2026; Szwajcok et al., arXiv:2609.10246, 9 Sep 2026; Virtuals, capital formation and launch mechanics, fetched 27 Dec 2026; spore.fun API, read 27 Dec 2026; wiki: token issuance and memecoin fitness, checked 27 Dec 2026. <https://pump.fun/docs/fees> <https://arxiv.org/html/2602.14860> <https://arxiv.org/html/2609.10246> <https://whitepaper.virtuals.io/about-virtuals/capital-formation-layer/virtuals-launch-mechanics> <https://www.spore.fun/api/trpc/status,listAgent?batch=1&input=%7B%7D> <https://github.com/autonomica-xyz/sovereign-agents-research/blob/main/wiki/pages/token-issuance-fitness.md>
