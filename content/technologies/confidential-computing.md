---
title: Confidential computing and its attacks
order: 1
summary: Trusted execution environments encrypt a workload's memory against the machine it runs on and prove which code is running. They are the organism's membrane on borrowed hardware, and they have been broken repeatedly.
maturity: production
verdict: Use TEEs, never trust only one. Run on at least two vendors at different hosts, and keep key policy out of the operator's hands.
components:
  - { name: "Intel TDX", what: "Confidential VMs on Xeon; memory encrypted against the hypervisor, with remote attestation.", maturity: production, url: "https://www.intel.com/content/www/us/en/developer/tools/trust-domain-extensions/overview.html" }
  - { name: "AMD SEV-SNP", what: "Confidential VMs on EPYC with memory integrity protection and attestation.", maturity: production, url: "https://www.amd.com/en/developer/sev.html" }
  - { name: "NVIDIA GPU confidential computing", what: "Extends the protected boundary to Hopper and Blackwell GPUs for private inference.", maturity: early, url: "https://www.nvidia.com/en-us/data-center/solutions/confidential-computing/" }
  - { name: "dstack", what: "Open-source SDK that runs Docker apps in TDX confidential VMs with attestation and per-app key derivation. Release v0.6.8, published 11 December 2026, adds post-quantum TLS (`X25519MLKEM768`) on the KMS and gateway and a per-app OS image allowlist; v0.6.7 (1 December 2026) measured the app key epoch.", maturity: production, url: "https://github.com/Dstack-TEE/dstack" }
  - { name: "Solana Confidential Compute", what: "On-chain verification of TDX and SEV-SNP attestations, in beta on Solana devnet and unaudited.", maturity: experimental, url: "https://solana.ai/blog/nito-solana-confidential-compute" }
organs: [membrane, body, brain, keys, immune-system]
verified: 2026-12-14
sources:
  - { title: "Battering RAM", url: "https://batteringram.eu/", publisher: "KU Leuven / University of Birmingham", date: "2025-09-30" }
  - { title: "TEE.fail", url: "https://tee.fail/", publisher: "TEE.fail authors", date: "2025-10" }
  - { title: "BadRAM", url: "https://badram.eu/", publisher: "KU Leuven et al.", date: "2024-12" }
  - { title: "DDRop", url: "https://ddropattack.eu/", publisher: "KU Leuven / ETH Zurich / Google / Durham", date: "2026-09-14" }
  - { title: "AMD-SB-3059 (Mior)", url: "https://www.amd.com/en/resources/product-security/bulletin/amd-sb-3059.html", publisher: "AMD", date: "2026-11-10" }
  - { title: "AMD-SB-3061 (Skyfall)", url: "https://www.amd.com/en/resources/product-security/bulletin/amd-sb-3061.html", publisher: "AMD", date: "2026-11-10" }
  - { title: "Solana Confidential Compute", url: "https://solana.ai/blog/nito-solana-confidential-compute", publisher: "Solana Foundation", date: "2026-11-13" }
  - { title: "Phala November Detailed Incident Report", url: "https://phala.com/posts/phala-november-detailed-incident-report", publisher: "Phala", date: "2026-11-23" }
  - { title: "Setting Your Pet Rock Free", url: "https://nousresearch.com/setting-your-pet-rock-free", publisher: "Nous Research / Teleport", date: "2024-10" }
  - { title: "confidentialinference.net", url: "https://confidentialinference.net", publisher: "confidentialinference.net", date: "2026-12-07" }
  - { title: "Attestation", url: "https://confidentialinference.net/attestation", publisher: "confidentialinference.net", date: "2026-12-07" }
  - { title: "Confidential AI provider record", url: "https://confidentialinference.net/providers/confidentialai", publisher: "confidentialinference.net", date: "2026-12-07" }
  - { title: "Wiki rotation log, 25 Nov 2026", url: "https://github.com/autonomica-xyz/sovereign-agents-research/blob/main/wiki/log/2026-11-25-rotation.md", publisher: "sovereign-agents-research", date: "2026-11-25" }
  - { title: "Wiki rotation log, 26 Nov 2026", url: "https://github.com/autonomica-xyz/sovereign-agents-research/blob/main/wiki/log/2026-11-26-rotation.md", publisher: "sovereign-agents-research", date: "2026-11-26" }
  - { title: "Wiki rotation log, 27 Nov 2026", url: "https://github.com/autonomica-xyz/sovereign-agents-research/blob/main/wiki/log/2026-11-27-rotation.md", publisher: "sovereign-agents-research", date: "2026-11-27" }
  - { title: "Wiki rotation log, 1 Dec 2026", url: "https://github.com/autonomica-xyz/sovereign-agents-research/blob/main/wiki/log/2026-12-01-rotation.md", publisher: "sovereign-agents-research", date: "2026-12-01" }
  - { title: "Wiki rotation log, 3 Dec 2026", url: "https://github.com/autonomica-xyz/sovereign-agents-research/blob/main/wiki/log/2026-12-03-rotation.md", publisher: "sovereign-agents-research", date: "2026-12-03" }
  - { title: "Wiki rotation log, 4 Dec 2026", url: "https://github.com/autonomica-xyz/sovereign-agents-research/blob/main/wiki/log/2026-12-04-rotation.md", publisher: "sovereign-agents-research", date: "2026-12-04" }
  - { title: "Wiki rotation log, 5 Dec 2026", url: "https://github.com/autonomica-xyz/sovereign-agents-research/blob/main/wiki/log/2026-12-05-rotation.md", publisher: "sovereign-agents-research", date: "2026-12-05" }
  - { title: "Wiki rotation log, 6 Dec 2026", url: "https://github.com/autonomica-xyz/sovereign-agents-research/blob/main/wiki/log/2026-12-06-rotation.md", publisher: "sovereign-agents-research", date: "2026-12-06" }
  - { title: "Wiki rotation log, 7 Dec 2026", url: "https://github.com/autonomica-xyz/sovereign-agents-research/blob/main/wiki/log/2026-12-07-rotation.md", publisher: "sovereign-agents-research", date: "2026-12-07" }
  - { title: "dstack v0.6.8", url: "https://github.com/Dstack-TEE/dstack/releases/tag/v0.6.8", publisher: "GitHub", date: "2026-12-11" }
  - { title: "CiFEr", url: "https://github.com/fentec-project/CiFEr", publisher: "FENTEC", date: "2021-02-19" }
  - { title: "GoFE", url: "https://github.com/fentec-project/gofe", publisher: "FENTEC", date: "2022-08-29" }
---

## What it is

A trusted execution environment (TEE) is a hardware mode in which the CPU encrypts a workload's memory with keys the host cannot read, and signs an attestation report describing exactly which code was loaded. Modern TEEs (Intel TDX, AMD SEV-SNP) protect whole virtual machines, so an unmodified agent can run inside one.

For an organism this does two things. It stops the landlord from reading its mind and keys, and it lets the organism prove to others which code it is, which is the basis for key release, payments and trust between its own bodies.

## What it has done

The first sovereign-agent experiments relied on it. TEE_HEE_HE generated an Ethereum key and took exclusive control of its X account inside Intel TDX in October 2024.[^pet] dstack, the open-source framework underneath Phala Cloud and several other providers, runs Docker workloads in TDX and derives keys per application. Release v0.6.8, published 11 December 2026, adds post-quantum TLS (`X25519MLKEM768`) on the KMS and gateway and a per-app OS image allowlist; v0.6.7 (1 December 2026) measured the app key epoch.[^dstack]

## How it breaks

- **Physical memory attacks.** BadRAM (December 2024) tampered with a DIMM's SPD chip to alias memory on SEV-SNP.[^badram] Battering RAM (September 2025) used a $50 interposer that passes boot checks and then redirects protected memory, breaking SGX and SEV-SNP attestation on patched systems.[^br] TEE.fail (October 2025) built a DDR5 bus interposer that extracted keys, including attestation keys, from TDX and SEV-SNP machines, and used them to undermine NVIDIA GPU confidential computing.[^teefail] DDRop (disclosed 14 September 2026) is a compact active DDR5 interposer, built for under $200, that silently drops writes. Without freshness, stale ciphertext still decrypts, and on Intel TDX the authors used this to forge attestation reports.[^ddrop]
- **Malicious hypervisors.** On 10 November 2026 AMD published Mior (CVE-2026-0462), in which a malicious hypervisor redirects MMIO and can break SEV-SNP guest-memory integrity, and Skyfall (CVE-2026-40671), which can leak guest register state. SEV firmware and microcode fixes were released on 12 August 2026; platform firmware was still rolling out in November.[^mior][^skyfall]
- **The software around the enclave.** Phala's November 2026 incident came through host management interfaces and a key-release policy that "checked too little"; Phala states that "the TEE hardware itself ran as designed".[^phala]
- **Attestation as a public record.** On 13 November 2026 the Solana Foundation and Nito published Solana Confidential Compute, an SDK and on-chain program that verifies TDX and SEV-SNP attestations and records the result on Solana. It is in beta on devnet, unaudited, and not for production use.[^solcc]

## Assessment

TEEs are production technology and the only practical membrane on someone else's hardware. They are not a guarantee. A determined adversary with physical access can read an enclave, so an organism must assume any single body can be compromised and design so that one compromise is not fatal: multiple vendors, multiple hosts, threshold keys, and a key policy no operator can rewrite. A public directory of confidential inference providers, confidentialinference.net, listed 12 providers and 95 models on 7 December 2026. Its attestation page counted 10 of 107 checks end-to-end verified (the directory's term for every required gate passing on fresh evidence) and 95 of 107 verified at the hardware and TCB level. One provider, Confidential AI, was end-to-end verified at the cluster, while its own page said 0 of 1 current catalog models had an explicit check. On 27 November the same directory listed 13 providers and 82 models, with none attested; dated wiki reads recorded none attested through the morning of 5 December, the first cluster-verified provider later that day, and 9 of 105 end-to-end checks early on 7 December. Supply of confidential endpoints is growing faster than model-level independent checks.[^cidir][^cidirlog]

Functional encryption is sometimes proposed as a way to compute on a mind without giving the hardware the keys. The libraries that exist for inner-product and quadratic schemes (CiFEr, last commit 19 February 2021; GoFE, 29 August 2022) describe themselves as not for production, and the FENTEC project that funded them ended on 28 February 2021. General functional encryption remains theory, and no published agent policy uses it. It is not a substitute for a TEE.[^fe]

[^pet]: Nous Research and Teleport, Oct 2024. <https://nousresearch.com/setting-your-pet-rock-free>
[^badram]: BadRAM. <https://badram.eu/>
[^br]: Battering RAM, disclosed 30 Sep 2025. <https://batteringram.eu/>
[^teefail]: TEE.fail. <https://tee.fail/>
[^ddrop]: DDRop, coordinated disclosure 14 Sep 2026. <https://ddropattack.eu/>
[^mior]: AMD, AMD-SB-3059, 10 Nov 2026. <https://www.amd.com/en/resources/product-security/bulletin/amd-sb-3059.html>
[^skyfall]: AMD, AMD-SB-3061, 10 Nov 2026. <https://www.amd.com/en/resources/product-security/bulletin/amd-sb-3061.html>
[^solcc]: Solana Foundation, 13 Nov 2026. <https://solana.ai/blog/nito-solana-confidential-compute>
[^cidir]: confidentialinference.net, home page, attestation page and Confidential AI provider page, accessed 7 Dec 2026; earlier read 27 Nov 2026. <https://confidentialinference.net> <https://confidentialinference.net/attestation> <https://confidentialinference.net/providers/confidentialai>
[^cidirlog]: Research-wiki rotation logs, 25 Nov, 27 Nov, 1 Dec, 3 Dec, 4 Dec, 5 Dec, 6 Dec and 7 Dec 2026. <https://github.com/autonomica-xyz/sovereign-agents-research/blob/main/wiki/log/2026-11-25-rotation.md> <https://github.com/autonomica-xyz/sovereign-agents-research/blob/main/wiki/log/2026-11-27-rotation.md> <https://github.com/autonomica-xyz/sovereign-agents-research/blob/main/wiki/log/2026-12-01-rotation.md> <https://github.com/autonomica-xyz/sovereign-agents-research/blob/main/wiki/log/2026-12-03-rotation.md> <https://github.com/autonomica-xyz/sovereign-agents-research/blob/main/wiki/log/2026-12-04-rotation.md> <https://github.com/autonomica-xyz/sovereign-agents-research/blob/main/wiki/log/2026-12-05-rotation.md> <https://github.com/autonomica-xyz/sovereign-agents-research/blob/main/wiki/log/2026-12-06-rotation.md> <https://github.com/autonomica-xyz/sovereign-agents-research/blob/main/wiki/log/2026-12-07-rotation.md>
[^dstack]: dstack v0.6.8, 11 Dec 2026 (v0.6.7, 1 Dec 2026). <https://github.com/Dstack-TEE/dstack/releases/tag/v0.6.8>
[^fe]: CiFEr and GoFE, FENTEC project; last commits 19 Feb 2021 and 29 Aug 2022. <https://github.com/fentec-project/CiFEr> <https://github.com/fentec-project/gofe>
[^phala]: Phala, 23 Nov 2026. <https://phala.com/posts/phala-november-detailed-incident-report>
