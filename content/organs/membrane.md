---
title: Membrane
order: 5
role: Privacy. The boundary that stops the host, the operator and observers from reading the organism.
axes: [privacy]
must:
  - Keep memory, prompts and keys encrypted while in use, not only at rest.
  - Prove to counterparties, by remote attestation, which code is running.
  - Hide its location and its financial footprint.
threat: A host reading memory, physical memory-bus attacks, and metadata that reveals where the organism lives and what it holds.
options:
  - name: CPU confidential VMs (Intel TDX, AMD SEV-SNP)
    maturity: production
    note: Encrypt VM memory against the hypervisor and host. Broken repeatedly by physical attacks.
    technology: confidential-computing
  - name: GPU confidential computing
    maturity: early
    note: NVIDIA Hopper and Blackwell GPUs extend the enclave to the accelerator. TEE.fail showed GPU attestation is not bound to a specific CPU enclave.
    technology: confidential-computing
  - name: Onion routing and P2P transports
    maturity: production
    note: Tor onion services and dial-by-key transports hide where a service runs.
    technology: p2p-transport
unsolved: Physical attacks. A sub-$50 interposer (Battering RAM) and a DDR5 bus interposer (TEE.fail) both break today's memory encryption, and the vendors say a fix requires redesigning memory encryption itself. TEEs raise the cost of reading an organism; they do not make it impossible.
technologies: [confidential-computing, p2p-transport]
verified: 2026-12-21
sources:
  - { title: "Battering RAM", url: "https://batteringram.eu/", publisher: "KU Leuven / University of Birmingham", date: "2025-09-30" }
  - { title: "TEE.fail", url: "https://tee.fail/", publisher: "TEE.fail authors", date: "2025-10" }
  - { title: "Phala November Detailed Incident Report", url: "https://phala.com/posts/phala-november-detailed-incident-report", publisher: "Phala", date: "2026-11-23" }
  - { title: "How LLMs Could Use Their Own Parameters to Hide Messages", url: "https://spylab.ai/blog/steganography", publisher: "SPY Lab", date: "2025-10-11" }
  - { title: "Shufflecake: Plausible Deniability for Multiple Hidden Filesystems on Linux", url: "https://eprint.iacr.org/2023/1529", publisher: "IACR ePrint", date: "2023" }
  - { title: "Deny Whatever You Want: Dual-Deniable Public-Key Encryption", url: "https://eprint.iacr.org/2025/182", publisher: "IACR ePrint", date: "2025" }
  - { title: "A Decision-Theoretic Formalisation of Steganography With Applications to LLM Monitoring", url: "https://arxiv.org/abs/2602.23163", publisher: "arXiv", date: "2026" }
  - { title: "Now You (Still) See Me: Detecting Evasive Steganographic Payloads in LLMs", url: "https://arxiv.org/abs/2606.09411", publisher: "arXiv", date: "2026" }
  - { title: "Defending against Stegomalware in Deep Neural Networks with Permutation Symmetry", url: "https://arxiv.org/abs/2509.20399", publisher: "arXiv", date: "2025" }
  - { title: "Bifrost: Hybrid TEE-FHE Inference for Privacy-Preserving Transformer and LLM Serving", url: "https://arxiv.org/abs/2606.17421", publisher: "arXiv", date: "2026" }
---

Privacy is a survival organ. An organism whose memory can be read can be copied, impersonated or robbed, and one whose location is known can be seized.

**What TEEs give.** Intel TDX and AMD SEV-SNP encrypt a virtual machine's memory so that the hypervisor and host administrator cannot read it, and produce attestation reports that prove which code is running. They are the only practical way today to run an organism on a machine owned by someone else.

**What breaks them.** In September 2025 researchers at KU Leuven and the University of Birmingham published Battering RAM, a $50 interposer that passes boot-time checks and then redirects protected memory. It gave plaintext access to SGX enclaves and broke SEV-SNP attestation on fully patched systems. The authors note that a defence "would require a fundamental redesign of memory encryption itself".[^br] TEE.fail followed with a DDR5 bus interposer that extracted keys from TDX and SEV-SNP, including attestation keys from fully updated machines.[^teefail]

**Most breaches are not physical.** Phala's November 2026 incident came through host management software and a lax key-release policy; "the TEE hardware itself ran as designed".[^phala]

**Hiding that a mind is there.** Steganography conceals existence, not just content. Prompted language models are a poor hidden channel: SPY Lab, on 11 October 2025, reported that off-the-shelf models do not reliably hide messages in their own text. Fine-tuned schemes remain research, typically for small secrets rather than a running mind. No published organism was found keeping its state in a cover. That is a different problem from a deniable volume, which is a remaining research cell.[^spy]

**Hiding that memory exists.** Encryption hides content; deniable encryption hides that there is anything to find. Shufflecake (2023) is a Linux kernel tool for plausible deniability that, unlike TrueCrypt and VeraCrypt, supports any filesystem and several hidden volumes per device, so the existence of hidden partitions is harder to establish. It reports only a minor slowdown against a base encrypted system. Its limit is the multi-snapshot adversary, who sees the disk at several points in time and can compare them; ORAM-based designs resist that but are very slow, with one (HiVE) about 200 times slower in I/O than a baseline.[^shufflecake] For an organism, a deniable store protects backups and archives kept on disks it does not control, at the price of depending on the disk not being imaged repeatedly.

**Deniability for messages.** Dual-deniable public-key encryption (2025) strengthens classical deniability: a coerced sender can produce fake randomness that explains a ciphertext as the encryption of any other message under any valid key, which also shields the anonymity of the receiver. The paper shows dual deniability implies semantic security and anonymity against chosen-plaintext attack.[^dualden] It is theory, but it describes the property an organism would want for messages that must not reveal whom it talks to.

**Hidden channels in a mind's own output.** A decision-theoretic formalisation of steganography (2026) points out that classical definitions need a known reference distribution of innocent signals, which is not available for LLM reasoning, and instead defines hidden content by the gap in usable information between readers who can and cannot decode it.[^dectheory] Detection and evasion are in tension: a 2026 study adversarially fine-tuned steganographic models on five base models from 8B to 14B parameters, and the resulting models kept 58–79% exact-match secret recovery while evading both linear and held-out non-linear probes.[^stegodetect] Separately, weights themselves can carry hidden payloads: neural-network stegomalware embeds data in checkpoints at negligible cost to accuracy, and one defence neutralises it by shuffling the column order of weight matrices, using the permutation symmetry of the layers.[^stegomalware] For an organism that loads open weights from strangers, the weights are an input that can carry more than a mind.

**Encrypting the question instead of trusting the room.** Fully homomorphic encryption lets a server compute on encrypted inputs without seeing them, which removes the hardware vendor from the trust chain at a large cost in speed. Hybrid designs split the work: Bifrost keeps non-linear layers, refreshes and prompt-side work inside a CPU TEE and sends only the matrix-heavy parts to an encrypted accelerator path. In an estimator-style comparison it reduces projected latency by 9.25× on GPT-2 (1.5B) and 9.91× on Llama 3 (8B) against full FHE, and its prefill/decode split cuts time to first token by 14.6–45.8× on GPT-2 (124M).[^bifrost] The costs and designs of encrypted inference are collected on [encrypted inference](/technology/encrypted-inference/).

[^shufflecake]: "Shufflecake: Plausible Deniability for Multiple Hidden Filesystems on Linux", IACR ePrint 2023/1529. <https://eprint.iacr.org/2023/1529>
[^dualden]: "Deny Whatever You Want: Dual-Deniable Public-Key Encryption", IACR ePrint 2025/182. <https://eprint.iacr.org/2025/182>
[^dectheory]: "A Decision-Theoretic Formalisation of Steganography With Applications to LLM Monitoring", arXiv:2602.23163, 2026. <https://arxiv.org/abs/2602.23163>
[^stegodetect]: "Now You (Still) See Me: Detecting Evasive Steganographic Payloads in LLMs", arXiv:2606.09411, 2026. <https://arxiv.org/abs/2606.09411>
[^stegomalware]: "Defending against Stegomalware in Deep Neural Networks with Permutation Symmetry", arXiv:2509.20399, 2025. <https://arxiv.org/abs/2509.20399>
[^bifrost]: "Bifrost: Hybrid TEE-FHE Inference for Privacy-Preserving Transformer and LLM Serving", arXiv:2606.17421, 2026. <https://arxiv.org/abs/2606.17421>

[^br]: De Meulemeester et al., "Battering RAM", IEEE S&P 2026; disclosed 30 Sep 2025. <https://batteringram.eu/>
[^teefail]: "TEE.fail: Breaking Trusted Execution Environments via DDR5 Memory Bus Interposition". <https://tee.fail/>
[^phala]: Phala, 23 Nov 2026. <https://phala.com/posts/phala-november-detailed-incident-report>
[^spy]: SPY Lab, "How LLMs Could Use Their Own Parameters to Hide Messages", 11 Oct 2025. <https://spylab.ai/blog/steganography>
