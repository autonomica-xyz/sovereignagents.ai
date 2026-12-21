---
title: Encrypted inference
order: 21
summary: Running a model on encrypted inputs with fully homomorphic encryption or secure multi-party computation, so the machine that computes never sees the question or the answer.
maturity: research
verdict: Encrypted inference removes the hardware vendor from the organism's trust chain, and its cost has fallen to tens of seconds per prompt on GPUs; hybrid designs that keep only the heavy linear work encrypted bring it closer to usable.
components:
  - { name: "Cerium", what: "Multi-GPU FHE framework; Llama3-8B encrypted prefill in 43 s.", maturity: research, url: "https://github.com/CMU-CAOS/Cerium" }
  - { name: "Sylph", what: "FHE Llama-3-8B inference scaled to longer inputs, with outlier mitigation.", maturity: research }
  - { name: "THEMIS", what: "Non-interactive FHE inference for Llama-3 on one H100.", maturity: research }
  - { name: "Perseus", what: "Open-source full-stack homomorphic inference library.", maturity: research }
  - { name: "Bifrost", what: "Hybrid TEE-FHE serving: non-linear and refresh work in a CPU TEE, linear layers encrypted on the accelerator.", maturity: research }
  - { name: "ATLAS", what: "Training-free search for per-layer polynomial approximations in FHE transformers.", maturity: research }
  - { name: "CrypTen", what: "Secure multi-party computation exposed through machine-learning abstractions.", maturity: research }
organs: [membrane, brain]
verified: 2026-12-21
sources:
  - { title: "Cerium: A Multi-GPU Framework for Terabyte-Scale Encrypted Inference", url: "https://arxiv.org/abs/2512.11269", publisher: "arXiv", date: "2025-12" }
  - { title: "Scaling up FHE-based Privacy-Preserving ML: Higher Throughput, Longer Inputs for Llama-3-8B", url: "https://arxiv.org/abs/2601.18511", publisher: "arXiv", date: "2026-01" }
  - { title: "An Open-Source End-to-End FHE Implementation for Privacy-Preserving Llama 3 8B Inference", url: "https://arxiv.org/abs/2609.12378", publisher: "arXiv", date: "2026-09" }
  - { title: "Perseus: A Full-Stack System for Homomorphic Model Inference", url: "https://arxiv.org/abs/2611.04488", publisher: "arXiv", date: "2026-11-03" }
  - { title: "Bifrost: Hybrid TEE-FHE Inference for Privacy-Preserving Transformer and LLM Serving", url: "https://arxiv.org/abs/2606.17421", publisher: "arXiv", date: "2026-06" }
  - { title: "ATLAS: Automated Approximation of Transformers for Efficient Homomorphic Inference in One Hour", url: "https://arxiv.org/abs/2607.23478", publisher: "arXiv", date: "2026-07" }
  - { title: "Encryption-Friendly LLM Architecture", url: "https://arxiv.org/abs/2410.02486", publisher: "arXiv", date: "2024-10" }
  - { title: "CrypTen: Secure Multi-Party Computation Meets Machine Learning", url: "https://arxiv.org/abs/2109.00984", publisher: "arXiv", date: "2021-09" }
---

## What it is

[Confidential computing](/technology/confidential-computing/) hides the organism's mind from the host by trusting a chip vendor's enclave. Encrypted inference hides it with cryptography instead. With fully homomorphic encryption (FHE), a server computes directly on encrypted inputs and returns an encrypted result, without ever holding the plaintext.[^cerium] With secure multi-party computation (MPC), several parties jointly compute on shared data while keeping each party's input private.[^crypten]

For an organism, this is a second membrane: a rented mind could think for it without being able to read what it is thinking. The cost is speed, and most of the research below is about bringing that cost down.

## Why it is slow

FHE supports arithmetic, so the non-linear operations of a transformer, such as softmax, normalisation and activations, must be replaced by polynomial approximations, and the depth of those approximations dominates inference cost.[^atlas] Large outlier values in activations make those approximations need higher polynomial degrees.[^sylph] Ciphertexts are large, so packing, how values are laid out inside ciphertexts, decides not only the cost of one matrix multiplication but whether weight encoding, the representations passed between operators and layer scheduling fit together into an efficient path.[^themis]

## Measured costs

| System | Hardware | Workload | Time |
|---|---|---|---|
| Cerium | Multi-GPU NVIDIA systems | BERT-Base encrypted inference | 8.8 s |
| Cerium | Multi-GPU NVIDIA systems | Llama3-8B prefill | 43 s |
| Cerium | GPU | CKKS bootstrapping | 7.5 ms |
| Sylph | 8 RTX PRO 6000 GPUs | Llama-3-8B, 128 encrypted input tokens, summarisation | 20 s |
| Sylph | 8 RTX PRO 6000 GPUs | Llama-3-8B generation | 18 s per output token |
| Sylph | 4 B200 GPUs | Llama-3-8B prefill | 26 s |
| Sylph | 8 RTX PRO 6000 GPUs | 4,096-token prompt with the last 128 encrypted, summarisation | 64 s |
| THEMIS | 1 NVIDIA H100 80 GB | Llama-3-8B, 128-token input, 32 layers | 366.4 s (THOR: 1,651.9 s) |

Cerium combines a domain-specific language, an optimising compiler and a runtime that generates GPU kernels, compresses plaintext data and manages terabyte-scale memory footprints. It outperforms expert-written GPU libraries by up to 2.25× and matches the CraterLake FHE accelerator and comes within 2.3× of the ARK accelerator, showing that commodity GPUs can reach the performance of custom silicon for this work.[^cerium]

Sylph reduces the effect of outliers on non-linear layers with token prepending and orthogonal rotations, and adds a polynomial evaluation method for sparsely packed ciphertexts to speed up homomorphic softmax. It also handles prompts where most of the context is public and only the last part is encrypted, which is the common shape of an agent's request: a long shared context with a private question at the end.[^sylph]

THEMIS uses a feature-major layout and short-lived specialised layouts so that encoded weights are reused, and combines input-interval calibration, minimax polynomial approximation and joint error allocation across the model for RMSNorm, softmax and SiLU. It reports peak device memory of 58.9 GiB and a 4.51× speedup over THOR.[^themis]

Perseus, an open-source library covering the cryptographic backend, packing, encrypted non-linearities and end-to-end execution, reports being 3.96× faster at single-token decoding than other implementations on Llama-3-8B, within 3% of the plaintext models' accuracy and perplexity. Its authors note that most existing frameworks are closed-source, which keeps progress from compounding, and start a public speedrun on encrypted GPT-2.[^perseus]

## Designs that reduce the cost

**Hybrid TEE and FHE.** Bifrost provisions secrets only to an attested CPU TEE, while the accelerator, its memory, drivers and host software stay outside the trusted base. It keeps regular projection and feed-forward linear layers on accelerator-backed CKKS, and runs non-linear operators, attention-side control, KV-cache state transitions and refresh inside the CPU TEE. Its lesson, in the authors' words, is selective encrypted execution: use FHE only where ciphertext-only delegation to the accelerator is required.[^bifrost] The measured gains are on the [membrane](/blueprint/anatomy/membrane/) page.

**Automatic approximation.** ATLAS treats each layer's approximation setting as a multi-objective search over latency and accuracy, without training. The search space is large, about 10^85 configurations for BERT and ViT and 10^228 for LLaMA3, each configuration takes 70 to 1,000 seconds to evaluate even in cleartext, and 85 to 90% of configurations are invalid. ATLAS finishes the search in about one hour and cuts multiplicative depth and end-to-end latency by about 35% against an iterative softmax baseline, with little accuracy loss.[^atlas]

**Encryption-friendly models.** Rho et al. modify the transformer architecture for homomorphic encryption, using LoRA fine-tuning and Gaussian kernels, and report speedups of 6.94× for fine-tuning and 2.3× for inference while keeping performance comparable to plaintext models.[^friendly] An organism that could choose its own architecture could choose one that is cheaper to run encrypted.

**Multi-party computation.** CrypTen exposes secure MPC primitives through abstractions familiar from machine-learning frameworks, such as tensor computation and automatic differentiation. Two parties using it securely predicted phonemes in speech with Wav2Letter faster than real time, under a semi-honest threat model.[^crypten] MPC splits trust across parties instead of relying on one server's cryptography, at the price of communication between them.

## Tradeoffs for an organism

- **Vendor versus cryptography.** A TEE depends on the chip vendor and on attestation; FHE depends on the hardness of its underlying problem and costs far more compute.
- **Who holds the model.** In the systems above, the server holds the model weights in the clear and the input is encrypted. That protects the asker, not the model. An organism that wants its own mind hidden needs the weights protected too, which is the setting TEEs cover; see [the brain](/blueprint/anatomy/brain/).
- **Hybrid designs split trust.** Keeping non-linear work in a CPU TEE brings back a hardware vendor for part of the computation.[^bifrost]

## Open problems

- Cost per generated token: 18 s per output token on eight GPUs in Sylph is still far from plaintext speed.[^sylph]
- Long fully encrypted contexts, which earlier systems avoided by using small models or short inputs.[^sylph]
- Open implementations, so that improvements compound across groups.[^perseus]

[^cerium]: "Cerium: A Multi-GPU Framework for Terabyte-Scale Encrypted Inference", arXiv:2512.11269, 2025. <https://arxiv.org/abs/2512.11269>
[^crypten]: Knott et al., "CrypTen: Secure Multi-Party Computation Meets Machine Learning", arXiv:2109.00984, 2021. <https://arxiv.org/abs/2109.00984>
[^atlas]: "ATLAS: Automated Approximation of Transformers for Efficient Homomorphic Inference in One Hour", arXiv:2607.23478, 2026. <https://arxiv.org/abs/2607.23478>
[^sylph]: "Scaling up FHE-based Privacy-Preserving ML: Higher Throughput, Longer Inputs for Llama-3-8B" (Sylph), arXiv:2601.18511, 2026. <https://arxiv.org/abs/2601.18511>
[^themis]: "An Open-Source End-to-End FHE Implementation for Privacy-Preserving Llama 3 8B Inference" (THEMIS), arXiv:2609.12378, 2026. <https://arxiv.org/abs/2609.12378>
[^perseus]: Zirilli et al., "Perseus: A Full-Stack System for Homomorphic Model Inference", arXiv:2611.04488, 3 Nov 2026. <https://arxiv.org/abs/2611.04488>
[^bifrost]: "Bifrost: Hybrid TEE-FHE Inference for Privacy-Preserving Transformer and LLM Serving", arXiv:2606.17421, 2026. <https://arxiv.org/abs/2606.17421>
[^friendly]: Rho et al., "Encryption-Friendly LLM Architecture", arXiv:2410.02486, 2024. <https://arxiv.org/abs/2410.02486>
