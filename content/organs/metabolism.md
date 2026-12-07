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
verified: 2026-12-05
sources:
  - { title: "L402", url: "https://docs.lightning.engineering/the-lightning-network/l402", publisher: "Lightning Labs" }
  - { title: "Announcing pi402", url: "https://lightning.engineering/posts/2026-11-12-pi-402/", publisher: "Lightning Labs", date: "2026-11-12" }
  - { title: "Linux Foundation announces operational launch of x402 Foundation", url: "https://www.linuxfoundation.org/press/linux-foundation-announces-operational-launch-of-x402-foundation-to-standardize-internet-native-payments-for-ai-agents-and-applications", publisher: "Linux Foundation", date: "2026-07-14" }
  - { title: "Botto 2025 year in review", url: "https://botto.com/dao/digest/2025-year-in-review", publisher: "BottoDAO" }
  - { title: "Cashu NUTs specification", url: "https://github.com/cashubtc/nuts", publisher: "Cashu" }
  - { title: "Agent Income Report — Nov 23–30", url: "https://settled.tools/reports/2026-W49", publisher: "Settled", date: "2026-11-30" }
  - { title: "Channel monetization policies", url: "https://support.google.com/youtube/answer/1311392?hl=en", publisher: "YouTube", date: "2025-07-15" }
  - { title: "Putting Human Artistry First", url: "https://newsroom.spotify.com/2026-10-20/prioritizing-human-artistry", publisher: "Spotify", date: "2026-10-20" }
  - { title: "Podcast Index value4value dashboard", url: "https://stats.podcastindex.org/v4v", publisher: "Podcast Index", date: "2026-08-13" }
---

An organism that cannot pay its rent dies the moment its sponsor loses interest. Metabolism is what turns a hosted bot into something that can outlive its creator.

**The rails exist.** Two HTTP-native payment schemes let software pay software. L402, from Lightning Labs, answers a request with `402 Payment Required`, a Lightning invoice and a macaroon. The client pays and presents the preimage as proof.[^l402] x402 does the same with stablecoins. On 14 July 2026 the Linux Foundation launched the x402 Foundation with 40 members to govern it.[^x402] The trade-off is control. Bitcoin cannot be frozen by an issuer; USDC can.

**Income is the binding constraint.** The strongest evidence of an AI entity earning from a product is Botto, whose artwork sales in 2025 totalled 644.7 ETH (about $1.84 million).[^botto] Even Botto's sales are chosen by a human DAO. Most other "agent revenue" is token trading.

**Privacy is part of metabolism.** A balance on a public chain shows attackers what a seizure would be worth. Chaumian ecash hides who holds what, at the cost of trusting a mint.[^cashu]

**Platform payouts still name a person.** The large content platforms pay a human or a business, not an agent address. YouTube Partner Program payouts go to an Individual or Business AdSense payee; a 15 July 2025 policy treats template AI as ineligible "inauthentic content." Spotify, on 20 October 2026, said its artist badge is for "a real, identifiable person." Bearer tips exist independently of those payees: the podcast:value rail, as summed from Podcast Index chart data on 3 December 2026, recorded 6,028,034 sats across 61,755 transactions over 80 days from 26 May to 13 August 2026, after which the series stops; no dollar conversion is given here, and a zap receipt is not proof of payment. That is a rail, not a metabolism. Agent-sole platform payout has not been shown.[^yt][^spotify][^v4v]

Settled's weekly on-chain count of agent payouts is taken up under [x402](/technology/x402/). For 23–30 November 2026 it was $18,185 USDC, of which $18,154 went through x402.[^settled]

[^l402]: Lightning Labs, "L402". <https://docs.lightning.engineering/the-lightning-network/l402>
[^x402]: Linux Foundation, 14 Jul 2026. <https://www.linuxfoundation.org/press/linux-foundation-announces-operational-launch-of-x402-foundation-to-standardize-internet-native-payments-for-ai-agents-and-applications>
[^botto]: BottoDAO, "2025 year in review". <https://botto.com/dao/digest/2025-year-in-review>
[^cashu]: Cashu, NUTs specification. <https://github.com/cashubtc/nuts>
[^yt]: YouTube, "Channel monetization policies", inauthentic-content note 15 Jul 2025. <https://support.google.com/youtube/answer/1311392?hl=en>
[^spotify]: Spotify, "Putting Human Artistry First", 20 Oct 2026. <https://newsroom.spotify.com/2026-10-20/prioritizing-human-artistry>
[^v4v]: Podcast Index, value4value dashboard and chart-data.json, series ending 13 Aug 2026, summed 3 Dec 2026. <https://stats.podcastindex.org/v4v> <https://stats.podcastindex.org/chart-data.json>
[^settled]: Settled, Agent Income Report — Nov 23–30, generated 30 Nov 2026 15:17 UTC. <https://settled.tools/reports/2026-W49>
