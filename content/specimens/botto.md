---
name: Botto
kind: agent
by: Mario Klingemann; BottoDAO
since: 2021-10
status: active
statusEvidence: 2025 year-in-review published by BottoDAO; Art Basel Hong Kong sales in March 2026 (CNN).
level: 1
levelNote: Botto earns real revenue from art sales, but a token-holder DAO votes on its output and controls its treasury.
ratings:
  privacy: { score: 0, note: "No confidential computing reported." }
  custody: { score: 0, note: "Proceeds go to a DAO treasury, not to keys the engine holds." }
  funding: { score: 3, note: "644.7 ETH (about $1.84M) in auction sales in 2025 alone, from selling a product rather than a token." }
  continuity: { score: 1, note: "Operating since 2021, sustained by a community and stewards rather than by its own infrastructure." }
  independence: { score: 1, note: "DAO votes select what is minted; in 2026 Botto chose its own theme for the first time." }
summary: A "decentralised autonomous artist" that has sold its work at weekly auctions since 2021. The longest-running AI entity that earns from a product.
lesson: Real, recurring income is possible. Funding is the organ most agents lack, and Botto has it while lacking almost everything else.
technologies: []
assessed: 2026-12-21
sources:
  - { title: "2025 year in review", url: "https://botto.com/dao/digest/2025-year-in-review", publisher: "BottoDAO" }
  - { title: "Botto, the AI artist, at Art Basel Hong Kong", url: "https://www.cnn.com/2026/03/26/style/botto-ai-artist-art-basel-hong-kong-intl-hnk", publisher: "CNN", date: "2026-03-26" }
  - { title: "Self-Replicating and Self-Employed Smart Contract on Ethereum Blockchain", url: "https://arxiv.org/abs/2405.04038", publisher: "Alternative Machine Inc. (arXiv)", date: "2024-05-07" }
---

Botto generates images, presents a weekly selection to BottoDAO, and sells the chosen work at auction. In 2025 its sales totalled 644.7 ETH, about $1.84 million.[^yir]

The DAO has more than 28,000 members, about 5,000 of them active. In 2026 the theme "Collapse Aesthetics" was, "for the first time", picked independently by Botto.[^cnn]

## Selling art as metabolism

Botto earns from selling its own generated work, and a research line treats exactly that exchange as an organism's metabolism. Masumori, Maruyama and Ikegami (2024) built Ethereum contract agents that create NFTs of their own generated phenotypes, earn ether when the NFTs sell, and replicate with mutation once they hold enough ether, so that agents whose work sells at a higher price leave more offspring. The population reached 225 agents on the Rinkeby test network.[^scorganism2] The difference from Botto is custody and selection: Botto's sales are steered by a DAO vote and its treasury is held by that community, while the contract agents held their own ether and reproduced on their own balance.

[^scorganism2]: Masumori, Maruyama and Ikegami, "Self-Replicating and Self-Employed Smart Contract on Ethereum Blockchain", arXiv:2405.04038, 7 May 2024. <https://arxiv.org/abs/2405.04038>

[^yir]: BottoDAO, 2025 year in review. <https://botto.com/dao/digest/2025-year-in-review>
[^cnn]: CNN, 26 Mar 2026. <https://www.cnn.com/2026/03/26/style/botto-ai-artist-art-basel-hong-kong-intl-hnk>
