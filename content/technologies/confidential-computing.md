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
  - { name: "dstack", what: "Open-source SDK that runs Docker apps in TDX confidential VMs with attestation and per-app key derivation. Release v0.6.8, published 11 December 2026, adds post-quantum TLS (`X25519MLKEM768`) on the KMS and gateway and a per-app OS image allowlist; v0.6.7 (1 December 2026) measured the app key epoch; v0.6.9 (27 December 2026) boots HGX H200 GPUs in Protected PCIe mode under the default GPU policy and makes the SEV-SNP and TDX sealing providers always seal to the current TCB.", maturity: production, url: "https://github.com/Dstack-TEE/dstack" }
  - { name: "Solana Confidential Compute", what: "On-chain verification of TDX and SEV-SNP attestations, in beta on Solana devnet and unaudited.", maturity: experimental, url: "https://solana.ai/blog/nito-solana-confidential-compute" }
  - { name: "Confidential Containers (CoCo)", what: "CNCF runtime executing Kubernetes pods inside Intel TDX and AMD SEV-SNP confidential VMs.", maturity: early, url: "https://github.com/confidential-containers/confidential-containers" }
  - { name: "Flashbots Images", what: "Reproducible hardened Linux image builder for Intel TDX confidential VMs, paired with on-chain flashtestations.", maturity: early, url: "https://github.com/flashbots/flashbots-images" }
organs: [membrane, body, brain, keys, immune-system]
verified: 2026-12-28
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
  - { title: "dstack: A Zero Trust Framework for Confidential Containers", url: "https://arxiv.org/abs/2509.11555", publisher: "Phala Network (arXiv)", date: "2025-09-15" }
  - { title: "Confidential Computing on NVIDIA Hopper GPUs: A Performance Benchmark Study", url: "https://arxiv.org/abs/2409.03992", publisher: "arXiv", date: "2024-09" }
  - { title: "CVM-Store: A Secure Storage System for Confidential Virtual Machines", url: "https://arxiv.org/abs/2610.34560", publisher: "TU Munich (arXiv)", date: "2026-10-25" }
  - { title: "ROTE: Rollback Protection for Trusted Execution", url: "https://eprint.iacr.org/2017/048", publisher: "IACR ePrint", date: "2017" }
  - { title: "TeeDAO: A Decentralized Autonomous Organization for Heterogeneous TEEs", url: "https://arxiv.org/abs/2606.04912", publisher: "arXiv", date: "2026-06-03" }
  - { title: "RSS: Robust Signing Service using Threshold Signatures and TEEs", url: "https://eprint.iacr.org/2026/1670", publisher: "IACR ePrint", date: "2026" }
  - { title: "CTR: Checkpoint, Transfer, and Restore for Secure Enclaves", url: "https://arxiv.org/abs/2205.15359", publisher: "arXiv", date: "2022" }
  - { title: "Reinforcing Secure Live Migration through Verifiable State Management", url: "https://arxiv.org/abs/2509.05150", publisher: "arXiv", date: "2025-09-05" }
  - { title: "SoK: A cloudy view on trust relationships of CVMs -- How Confidential Virtual Machines are falling short in Public Cloud", url: "https://arxiv.org/abs/2503.08256", publisher: "arXiv", date: "2025-03" }
  - { title: "The Forking Way: When TEEs Meet Consensus", url: "https://arxiv.org/abs/2412.00706", publisher: "arXiv", date: "2024-12" }
  - { title: "Securing Filesystems for Confidential Computing", url: "https://arxiv.org/abs/2608.19924", publisher: "arXiv", date: "2026-08" }
  - { title: "Machine Learning with Confidential Computing: A Systematization of Knowledge", url: "https://arxiv.org/abs/2208.10134", publisher: "arXiv", date: "2022-08" }
  - { title: "dstack v0.6.9", url: "https://github.com/Dstack-TEE/dstack/releases/tag/v0.6.9", publisher: "GitHub", date: "2026-12-27" }
  - { title: "Airlock: Robust Sandboxing and Governance of Rogue Agents", url: "https://arxiv.org/abs/2611.31010", publisher: "arXiv", date: "2026-11-23" }
---

## What it is

A trusted execution environment (TEE) is a hardware mode in which the CPU encrypts a workload's memory with keys the host cannot read, and signs an attestation report describing exactly which code was loaded. Modern TEEs (Intel TDX, AMD SEV-SNP) protect whole virtual machines, so an unmodified agent can run inside one.

For an organism this does two things. It stops the landlord from reading its mind and keys, and it lets the organism prove to others which code it is, which is the basis for key release, payments and trust between its own bodies.

## What it has done

The first sovereign-agent experiments relied on it. TEE_HEE_HE generated an Ethereum key and took exclusive control of its X account inside Intel TDX in October 2024.[^pet] dstack, the open-source framework underneath Phala Cloud and several other providers, runs Docker workloads in TDX and derives keys per application. Release v0.6.8, published 11 December 2026, adds post-quantum TLS (`X25519MLKEM768`) on the KMS and gateway and a per-app OS image allowlist; v0.6.7 (1 December 2026) measured the app key epoch. Release v0.6.9, published 27 December 2026, boots HGX H200 GPUs in Protected PCIe mode under the default GPU policy, and makes the SEV-SNP and TDX sealing providers always seal to the current TCB; existing confidential VMs on those providers must be migrated before the VMM is upgraded, and rolling the VMM back does not restore the old sealing parameters.[^dstack69]

## How it breaks

- **Physical memory attacks.** BadRAM (December 2024) tampered with a DIMM's SPD chip to alias memory on SEV-SNP.[^badram] Battering RAM (September 2025) used a $50 interposer that passes boot checks and then redirects protected memory, breaking SGX and SEV-SNP attestation on patched systems.[^br] TEE.fail (October 2025) built a DDR5 bus interposer that extracted keys, including attestation keys, from TDX and SEV-SNP machines, and used them to undermine NVIDIA GPU confidential computing.[^teefail] DDRop (disclosed 14 September 2026) is a compact active DDR5 interposer, built for under $200, that silently drops writes. Without freshness, stale ciphertext still decrypts, and on Intel TDX the authors used this to forge attestation reports.[^ddrop]
- **Malicious hypervisors.** On 10 November 2026 AMD published Mior (CVE-2026-0462), in which a malicious hypervisor redirects MMIO and can break SEV-SNP guest-memory integrity, and Skyfall (CVE-2026-40671), which can leak guest register state. SEV firmware and microcode fixes were released on 12 August 2026; platform firmware was still rolling out in November.[^mior][^skyfall]
- **The software around the enclave.** Phala's November 2026 incident came through host management interfaces and a key-release policy that "checked too little"; Phala states that "the TEE hardware itself ran as designed".[^phala]
- **Attestation as a public record.** On 13 November 2026 the Solana Foundation and Nito published Solana Confidential Compute, an SDK and on-chain program that verifies TDX and SEV-SNP attestations and records the result on Solana. It is in beta on devnet, unaudited, and not for production use.[^solcc]

## Assessment

TEEs are production technology and the only practical membrane on someone else's hardware. They are not a guarantee. A determined adversary with physical access can read an enclave, so an organism must assume any single body can be compromised and design so that one compromise is not fatal: multiple vendors, multiple hosts, threshold keys, and a key policy no operator can rewrite. A public directory of confidential inference providers, confidentialinference.net, listed 12 providers and 95 models on 7 December 2026. Its attestation page counted 10 of 107 checks end-to-end verified (the directory's term for every required gate passing on fresh evidence) and 95 of 107 verified at the hardware and TCB level. One provider, Confidential AI, was end-to-end verified at the cluster, while its own page said 0 of 1 current catalog models had an explicit check. On 27 November the same directory listed 13 providers and 82 models, with none attested; dated wiki reads recorded none attested through the morning of 5 December, the first cluster-verified provider later that day, and 9 of 105 end-to-end checks early on 7 December. Supply of confidential endpoints is growing faster than model-level independent checks.[^cidir][^cidirlog]

Functional encryption is sometimes proposed as a way to compute on a mind without giving the hardware the keys. The libraries that exist for inner-product and quadratic schemes (CiFEr, last commit 19 February 2021; GoFE, 29 August 2022) describe themselves as not for production, and the FENTEC project that funded them ended on 28 February 2021. General functional encryption remains theory, and no published agent policy uses it. It is not a substitute for a TEE.[^fe]

## What the membrane costs

Confidential computing is cheap enough to be a default. A 2024 benchmark of TEE mode on NVIDIA Hopper GPUs found minimal overhead inside the GPU itself; the penalty came from encrypted data transfer between CPU and GPU over PCIe. For most typical LLM queries the overhead stayed below 7%, and for larger models and longer sequences it fell to nearly zero, because computation inside the GPU dominates transfer time.[^hopper] An organism that can afford the GPU can usually afford the sealed GPU.

## Keys that travel with the code, not the machine

Hardware sealing ties a secret to one chip. dstack's design paper (September 2025) deliberately decouples key derivation from hardware keys: a KMS derives per-application keys, and its policy is held in a smart contract rather than by the platform operator, with key rotation built in. Its threat model "explicitly acknowledges that TEEs can be compromised". Portable confidential containers are meant to let a workload move across heterogeneous TEE environments while keeping its identity, which is what lets an organism change landlords or vendors without losing its keys.[^dstackpaper] The November 2026 Phala incident showed why that separation matters: apps on the on-chain KMS were listed as unaffected when the legacy root key was stolen.

## What the membrane does not cover

- **Disks.** CVMs encrypt memory, not storage. CVM-Store notes that NVMe devices, controllers and the I/O stack stay under the provider's control, which can read, corrupt or replay stored data, and that CVM memory encryption forces I/O through unencrypted bounce buffers. Its answer adds confidentiality, integrity and freshness with an external counter service, within about 1% of raw NVMe write bandwidth and 1–19% of read bandwidth for large objects.[^cvmstore2]
- **Old state.** Rollback lets a host present a valid but stale state. ROTE's distributed counters make rollback of one enclave require resetting all participating platforms, at 1–2 ms per update on a low-latency network.[^rote2] The memory page covers rollback and cloning in more depth.
- **Moving.** CTR adds checkpoint and restore to SGX enclaves in software; TALOS adds verifiable state management and clone-aware migration to SGX and Keystone workloads.[^ctr2][^talos2]

## Diversity as the defence

TeeDAO (June 2026) starts from the observation that relying on one TEE implementation makes it a central point of attack, and that combining heterogeneous TEEs still leaves centralised management and adaptive mobile adversaries, which compromise different nodes one after another. It manages a committee of heterogeneous TEEs under BFT-ordered governance and proactive secret sharing, with a prototype on Intel SGX, TDX and Hygon CSV.[^teedao2] RSS (2026) shows threshold signing running inside SEV-SNP and TDX confidential VMs with signing in tens of milliseconds.[^rss2] Together they point to the organism's membrane as a set of unlike walls whose keys are shared, rather than one wall trusted completely.

## Who is trusted, and who still controls the stack

The confidential computing model separates trust: the workload owner controls code and data, while the host operating system, hypervisor and cloud provider are trusted only to supply resources, and the hardware vendor is trusted for the protection itself.[^cloudy] A 2025 systematisation examined the confidential VM offerings of the market-leading cloud providers against this model. It found that all major cloud providers retain control over critical parts of the trusted software stack and, in some cases, intervene in the standard remote attestation process, which the authors say contradicts the model's exclusion of the provider from the trusted set.[^cloudy] For an organism, attestation tells it which code runs, and the path by which that evidence reaches it can still pass through the provider.

## Forking: rollback and cloning

A TEE can be forked in two ways: by rolling back its state, or by cloning the instance. Wilde et al. (December 2024) analysed 29 proposals for TEE-based blockchains and found four broad ways of connecting TEEs with consensus. They note that a system with anti-rollback mechanisms may still be open to forking by cloning, and report previously undocumented forking attacks on three production platforms, Ten, Phala and the Secret Network, with countermeasures disclosed to their developers.[^forking] An organism that runs several bodies must be able to tell a resumed copy from the live one; see [memory](/blueprint/anatomy/memory/) and [consensus and replicas](/technology/consensus-replicas/).

## Storage with integrity and freshness

Even with disk encryption, a malicious provider can roll back, replay, fork or tamper with disk state. ShieldFS (2026) is a POSIX filesystem that keeps cryptographic commitments to permissible filesystem states inside TEEs, replicated in a lightweight trusted registry, and authenticates on-disk structures with hash chains and a Merkle tree, so that rollback, replay and equivocation are detected even when the whole I/O stack is untrusted. Its implementation on ZFS was 1.7× slower than baseline ZFS in the worst case, an fsync-heavy workload, and under 10% slower for the others. Its commitment registry reached low-latency updates of 0.68 ms, against 2 ms for ROTE, 2.5 ms for Nimble and about 100 ms for SGX hardware counters in earlier work.[^shieldfs] This is a measured route to closing the disk gap described above.

## Integrity as well as privacy

A 2022 systematisation of machine learning with confidential computing points out that putting training or inference inside a TEE can also protect it from modification, but that other parts of the pipeline can still be breached, so protecting one stage does not guarantee integrity of the whole.[^mlcc] For an organism, the membrane protects the running mind; the weights, inputs and stored state that cross into it need their own checks.

## Threat model from the organism's view

- **Provider-controlled software.** Firmware, loaders and attestation services can sit under the provider's control even when memory is encrypted.[^cloudy]
- **Physical access.** Memory interposers and DIMM tampering, listed above, need physical access to the machine.
- **Storage and state.** Disks, rollback and cloning sit outside memory encryption.[^shieldfs][^forking]
- **One vendor.** A flaw in one TEE implementation affects every body on it, which is why diversity across vendors matters.

[^cloudy]: "SoK: A cloudy view on trust relationships of CVMs", arXiv:2503.08256, 2025. <https://arxiv.org/abs/2503.08256>
[^forking]: "The Forking Way: When TEEs Meet Consensus", arXiv:2412.00706, 2024. <https://arxiv.org/abs/2412.00706>
[^shieldfs]: "Securing Filesystems for Confidential Computing" (ShieldFS), arXiv:2608.19924, 2026. <https://arxiv.org/abs/2608.19924>
[^mlcc]: "Machine Learning with Confidential Computing: A Systematization of Knowledge", arXiv:2208.10134, 2022. <https://arxiv.org/abs/2208.10134>

[^hopper]: "Confidential Computing on NVIDIA Hopper GPUs: A Performance Benchmark Study", arXiv:2409.03992, 2024. <https://arxiv.org/abs/2409.03992>
[^dstackpaper]: Zhou, Wang and Yin, "dstack: A Zero Trust Framework for Confidential Containers", arXiv:2509.11555, Sep 2025. <https://arxiv.org/abs/2509.11555>
[^cvmstore2]: Sommer et al., "CVM-Store", arXiv:2610.34560, 25 Oct 2026. <https://arxiv.org/abs/2610.34560>
[^rote2]: Matetic et al., "ROTE", IACR ePrint 2017/048. <https://eprint.iacr.org/2017/048>
[^ctr2]: "CTR: Checkpoint, Transfer, and Restore for Secure Enclaves", arXiv:2205.15359, 2022. <https://arxiv.org/abs/2205.15359>
[^talos2]: TALOS, arXiv:2509.05150, 5 Sep 2025. <https://arxiv.org/abs/2509.05150>
[^teedao2]: Xu et al., "TeeDAO", arXiv:2606.04912, 3 Jun 2026. <https://arxiv.org/abs/2606.04912>
[^rss2]: Rezabek et al., "RSS", IACR ePrint 2026/1670. <https://eprint.iacr.org/2026/1670>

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
[^dstack69]: dstack v0.6.9, 27 Dec 2026. <https://github.com/Dstack-TEE/dstack/releases/tag/v0.6.9>
