---
title: Physical key shards
order: 15
summary: Splitting a master secret onto metal, paper or geographically spread devices, so that no one share is the key. Production as a human cold backup; agent-operated retrieval has not been shown.
maturity: early
verdict: Shamir backups for people are standardised and for sale. Every published shipping design still needs a person to open the container. An agent that retrieves its own shards is theory.
components:
  - { name: "SLIP-39", what: "SatoshiLabs' Shamir backup, Final since 18 December 2017. Trezor Safe Family has used Shamir as the default backup since June 2024.", maturity: production, url: "https://github.com/satoshilabs/slips/blob/master/slip-0039.md" }
  - { name: "BIP-93 / codex32", what: "A Shamir scheme encoded as a Bech32-style string. Still Draft, assigned 13 February 2023.", maturity: early, url: "https://github.com/bitcoin/bips/blob/master/bip-0093.mediawiki" }
  - { name: "Glacier protocol", what: "A 2019 multi-signature cold-storage procedure (v0.94 Beta). It does not claim to stop a single individual who can reach every share.", maturity: early, url: "https://glacierprotocol.org/assets/glacier.pdf" }
organs: [keys]
verified: 2026-12-14
sources:
  - { title: "VeraCrypt release notes", url: "https://veracrypt.io/en/Release%20Notes.html", publisher: "VeraCrypt", date: "2026-11-02" }
  - { title: "Shufflecake releases", url: "https://codeberg.org/shufflecake/shufflecake-c/releases", publisher: "Shufflecake", date: "2026-11-27" }
  - { title: "Dual-Deniable Public-Key Encryption", url: "https://eprint.iacr.org/2025/182", publisher: "IACR ePrint", date: "2025" }
  - { title: "Threshold Fully Deniable Interactive Encryption", url: "https://eprint.iacr.org/2026/1900", publisher: "IACR ePrint", date: "2026-09-05" }
  - { title: "SLIP-0039", url: "https://github.com/satoshilabs/slips/blob/master/slip-0039.md", publisher: "SatoshiLabs", date: "2017-12-18" }
  - { title: "What is Shamir backup?", url: "https://trezor.io/learn/advanced/standards-proposals/what-is-shamir-backup", publisher: "Trezor" }
  - { title: "BIP-93, codex32", url: "https://github.com/bitcoin/bips/blob/master/bip-0093.mediawiki", publisher: "bitcoin/bips", date: "2023-02-13" }
  - { title: "Glacier protocol v0.94 Beta", url: "https://glacierprotocol.org/assets/glacier.pdf", publisher: "Glacier", date: "2019-04-22" }
  - { title: "Multi-signature security", url: "https://glacierprotocol.org/docs/overview/multi-signature-security/", publisher: "Glacier" }
  - { title: "Casa pricing", url: "https://casa.io/pricing", publisher: "Casa", date: "2026-11-30" }
  - { title: "Snitko v. United States", url: "https://law.justia.com/cases/federal/appellate-courts/ca9/22-56050/22-56050-2024-01-23.html", publisher: "U.S. Court of Appeals for the Ninth Circuit", date: "2024-01-23" }
  - { title: "Agent Identity Protocol v0.2", url: "https://www.gong.com/protocol", publisher: "Gong", date: "2026-04-27" }
---

## What it is

A physical key shard is a share of a master secret stored on something you can hold or hide: a steel plate, a piece of paper, a hardware wallet in a box. Threshold reconstruction is the same idea as [on-chain threshold keys](/technology/threshold-keys/), but the shares live in places rather than in a signing network.

SLIP-39 has been Final since 18 December 2017, and Trezor Safe Family has used Shamir backup as the default since June 2024.[^slip] BIP-93 (codex32) remains Draft.[^bip93] Glacier, whose v0.94 Beta PDF is dated 22 April 2019, describes a 2-of-4 cold-storage layout; the protocol itself says it "does not address preventing access to funds by a single individual," and its 2019 figures for setup cost (over $600 and about eight hours) are of that date only.[^glacier] Casa's public pricing, fetched 30 November 2026, listed a Standard plan at $250 a year with a Casa-held key, and a Premium plan at $2,100 a year for a five-key setup advertised as having "wider geographic distribution." Whether Premium still counts a Casa key was not verified here.[^casa]

## Why it matters to an organism

A key that exists only in one enclave dies with that machine. Spreading shares across places is the oldest way to survive the loss of one body. For a human operator, this is production.

For an organism acting alone, reconstruction is the unsolved step. Assembling the master secret from shares produces the secret in one place, at one time. Every published shipping design still needs a person to open the container. The nearest specification, Gong's Agent Identity Protocol v0.2 (13 April 2026, updated 27 April 2026), keeps a Shamir root on a human operator's devices and states that agent keys "cannot outlive its operator's key." No deployment count was published.[^gong]

## One facility, one warrant

Geographic spread only helps if the shares are not all in one place a single process can open. Glacier's documentation records that the protocol was "intentionally seized." In *Snitko v. United States* (Ninth Circuit, 23 January 2024), the FBI seized 700 boxes at US Private Vaults; a later holding found the inventory unlawful, but the boxes had already been opened. One facility was reached with one warrant.[^snitko]

## A second password

A hidden volume is the single-copy version of the same idea: a second ciphertext inside space that already looks random, opened by a different password. VeraCrypt 1.26.31 (2 November 2026) still ships hidden volumes and a hidden operating system, free of charge. Its own documentation says two snapshots of the unmounted volume can show which sectors changed, that TRIM can affect deniability and that Linux does not block TRIM by default, and that a hidden operating system should not be connected to a network. CVE-2026-54073, fixed in 1.26.29 (9 June 2026), wrote plaintext zero sectors every 128 MiB in file containers created by 1.26.6 through 1.26.28.[^vera] Shufflecake v0.6.3 (27 November 2026) hides up to 15 volumes on Linux and is still marked a pre-release; its authors say not to rely on it for anything important, and its paper reports no native protection against an adversary who takes several snapshots.[^shuffle] Cryptographic deniable encryption, which opens one ciphertext to a fake plaintext, appears only in papers such as An and Zhang (PKC 2025) and Abapour (eprint 2026/1900, 5 September 2026). No published agent keeps its keys in a hidden volume. The mechanism assumes a person who chooses which password to give, and a running process that holds both keys in memory is not deniable once memory is imaged.

## What is missing

Agent-operated retrieval — the organism itself collecting enough shares to sign, without a human in the loop — has not been shown. Until it is, physical shards are a human cold backup sitting beside the organism, not a part of it.

[^slip]: SatoshiLabs, SLIP-0039, Final, created 18 Dec 2017; Trezor, "What is Shamir backup?". <https://github.com/satoshilabs/slips/blob/master/slip-0039.md> <https://trezor.io/learn/advanced/standards-proposals/what-is-shamir-backup>
[^bip93]: BIP-93, assigned 13 Feb 2023. <https://github.com/bitcoin/bips/blob/master/bip-0093.mediawiki>
[^glacier]: Glacier protocol v0.94 Beta, PDF created 22 Apr 2019, and "Multi-signature security". <https://glacierprotocol.org/assets/glacier.pdf> <https://glacierprotocol.org/docs/overview/multi-signature-security/>
[^casa]: Casa pricing, fetched 30 Nov 2026. <https://casa.io/pricing>
[^gong]: Gong, Agent Identity Protocol v0.2, 13 Apr 2026, updated 27 Apr 2026. <https://www.gong.com/protocol>
[^snitko]: *Snitko v. United States*, 9th Cir., 23 Jan 2024. <https://law.justia.com/cases/federal/appellate-courts/ca9/22-56050/22-56050-2024-01-23.html>
[^vera]: VeraCrypt, "Plausible Deniability", "Security Requirements and Precautions Pertaining to Hidden Volumes", "Trim Operation" and Release Notes (1.26.31, 2 Nov 2026; 1.26.29, 9 Jun 2026), read 10 Dec 2026. <https://veracrypt.io/en/Plausible%20Deniability.html> <https://veracrypt.io/en/Release%20Notes.html>
[^shuffle]: Shufflecake releases, v0.6.3, 27 Nov 2026; Anzuoni and Gagliardoni, CCS 2023, eprint 2023/1529; An and Zhang, eprint 2025/182; Abapour, eprint 2026/1900. <https://codeberg.org/shufflecake/shufflecake-c/releases> <https://eprint.iacr.org/2023/1529> <https://eprint.iacr.org/2025/182> <https://eprint.iacr.org/2026/1900>
