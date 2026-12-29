---
title: Chaumian ecash (Cashu and Fedimint)
order: 5
summary: Blind-signed bearer tokens backed by bitcoin. Private and simple to spend from software, at the cost of trusting a mint or a federation of guardians.
maturity: early
verdict: Good for private day-to-day spending and paying per request; keep only working balances in it, because the mint is a custodian.
components:
  - { name: "Cashu", what: "Single-mint ecash; tokens are strings an agent can pass in an HTTP header.", maturity: early, url: "https://github.com/cashubtc/nuts" }
  - { name: "Fedimint", what: "Ecash run by a federation of guardians holding deposits in a threshold multisig.", maturity: early, url: "https://fedimint.org" }
  - { name: "Cashu Development Kit (CDK)", what: "Rust mint and wallet implementation of the Cashu ecash protocol.", maturity: early, url: "https://github.com/cashubtc/cdk" }
  - { name: "Cashu Coco and cashu-skill", what: "Modular TypeScript wallet toolkit (coco) and SQLite-backed CLI skill (cashu-skill) for agent ecash spending.", maturity: early, url: "https://github.com/cashubtc/coco" }
  - { name: "cashu-l402", what: "Independent TypeScript bridge for atomic exchange between Cashu ecash proofs (NUT-10/11/14) and L402 macaroons.", maturity: experimental, url: "https://github.com/Traviseric/cashu-l402" }
organs: [metabolism, membrane]
verified: 2026-12-21
sources:
  - { title: "Cashu NUTs", url: "https://github.com/cashubtc/nuts", publisher: "Cashu" }
  - { title: "Fedimint", url: "https://fedimint.org", publisher: "Fedimint" }
  - { title: "NUT-11: Pay-to-Public-Key (P2PK)", url: "https://cashubtc.github.io/nuts/legacy/11/", publisher: "Cashu NUTs" }
  - { title: "NUT-24: HTTP 402 Payment Required", url: "https://cashubtc.github.io/nuts/24/", publisher: "Cashu NUTs" }
  - { title: "NUT-28: Pay-to-Blinded-Key", url: "https://cashubtc.github.io/nuts/28", publisher: "Cashu NUTs" }
  - { title: "NIP-60: Cashu Wallets", url: "https://github.com/nostr-protocol/nips/blob/master/60.md", publisher: "Nostr NIPs" }
  - { title: "NIP-61: Nutzaps", url: "https://github.com/nostr-protocol/nips/blob/master/61.md", publisher: "Nostr NIPs" }
  - { title: "Routstr overview", url: "https://docs.routstr.com/overview/", publisher: "Routstr" }
  - { title: "Fedimint", url: "https://github.com/fedimint/fedimint", publisher: "GitHub" }
---

## What it is

David Chaum's blind signatures let a mint sign a token without seeing it, so it cannot later link the token to the person who withdrew it. Cashu implements this for bitcoin with a single mint; tokens are bearer strings that can be passed between programs.[^cashu] Fedimint replaces the single mint with a federation of guardians who run consensus and hold deposits in a threshold multisig.[^fedi]

## Why it matters to an organism

Ecash hides the organism's spending from chain observers and from the mint itself. It needs no channel management, and a token can be attached to a request, which makes pay-per-call simple.

## Limits

The mint can disappear with the deposits or refuse to redeem. A federation spreads that risk across guardians but does not remove it. Hold small balances, spread across several mints, and settle to self-held bitcoin.

## How ecash fits an organism's payments

**Paying per request.** Cashu's NUT-24 specifies native HTTP 402 payment with ecash in an `X-Cashu` header, and Blossom's BUD-07 uses it for paid storage.[^nut24] Routstr, a decentralised OpenAI-compatible inference router, has providers announce models and prices on Nostr and clients pay per request with Cashu, with no account; its local daemon picks the cheapest provider and fails over.[^routstr] For an organism this is a way to buy thinking one request at a time from many providers, and to sell spare inference the same way.

**Locks and receiver privacy.** NUT-11 adds pay-to-public-key and multisig locks to tokens,[^nut11] so a token can be bound to a key instead of being spendable by anyone who holds the string. NUT-28, pay-to-blinded-key, hides the receiver's key from the mint.[^nut28]

**A wallet that follows the key.** NIP-60 stores a Cashu wallet's state as encrypted Nostr events, so the wallet follows the key across devices, and NIP-61 nutzaps are Cashu tokens locked to a recipient's key and published on Nostr, which lets anyone pay an organism's identity without an invoice round trip.[^nip60][^nip61] A wallet stored this way survives the loss of every body as long as the key survives.

## Federations as a treasury held by bodies

Fedimint guardians run the mint together over AlephBFT consensus and hold deposits in a threshold multisig, for example 3-of-4. Consensus tolerates a malicious or offline minority and halts, then resumes, if a majority drops; it adds about one second to payments.[^fedi2] Recovering a dead federation needs t keys plus at least one guardian database. The public observer listed 23 federations holding about 3.2 BTC on 23 November 2026, and records an expiry time and successor for federations that announce a shutdown and a replacement.[^fedi2]

The research wiki notes a shape in which three or more bodies of one organism, on different hosts, run a federation themselves, so the treasury is held by a threshold of the organism's own bodies with no outside custodian. That shape has not been observed in a tracked organism.

[^nut11]: Cashu, "NUT-11: Pay-to-Public-Key (P2PK)". <https://cashubtc.github.io/nuts/legacy/11/>
[^nut24]: Cashu, "NUT-24: HTTP 402 Payment Required". <https://cashubtc.github.io/nuts/24/>
[^nut28]: Cashu, "NUT-28: Pay-to-Blinded-Key". <https://cashubtc.github.io/nuts/28>
[^routstr]: Routstr, overview. <https://docs.routstr.com/overview/>
[^nip60]: Nostr, "NIP-60: Cashu Wallets". <https://github.com/nostr-protocol/nips/blob/master/60.md>
[^nip61]: Nostr, "NIP-61: Nutzaps". <https://github.com/nostr-protocol/nips/blob/master/61.md>
[^fedi2]: Fedimint. <https://github.com/fedimint/fedimint>

[^cashu]: Cashu NUTs. <https://github.com/cashubtc/nuts>
[^fedi]: Fedimint. <https://fedimint.org>
