---
name: Oasis ROFL
kind: platform
by: Oasis
since: 2025-07
status: active
statusEvidence: Mainnet launched 2 Jul 2025 (Oasis). On 23 Nov 2026 the Sapphire registry listed 184 apps and 8 with running instances (Oasis Nexus API).
level: 2
levelNote: Apps run in Intel TEEs and receive keys from a contract-governed key manager, and can rent machines on-chain. Almost all running instances sit on one foundation-operated provider.
ratings:
  privacy: { score: 2, note: "Apps run in Intel SGX or TDX and attest to a registry on Sapphire." }
  custody: { score: 2, note: "Keys are released by Oasis's key manager under a policy held on-chain, not by a single worker." }
  funding: { score: 0, note: "A platform; we found no evidence of ROFL apps funding themselves." }
  continuity: { score: 1, note: "The design lets an app recover secrets on any attested host, but almost all live instances run on one provider." }
  independence: { score: 1, note: "One chain, Intel hardware only, and one organisation hosting nearly every running instance." }
summary: Runtime Off-chain Logic — a marketplace where attested TEE apps register on Oasis Sapphire, rent machines, and receive keys from a contract-governed key manager.
lesson: Paying for a confidential body on-chain is the right loop. It is not a market if almost every machine belongs to one landlord.
technologies: [confidential-computing, threshold-keys]
assessed: 2026-12-21
sources:
  - { title: "ROFL mainnet launch", url: "https://oasis.net/blog/rofl-mainnet-launch", publisher: "Oasis", date: "2025-07-02" }
  - { title: "ROFL documentation", url: "https://docs.oasis.io/build/rofl/", publisher: "Oasis" }
  - { title: "Oasis Nexus API, ROFL apps", url: "https://nexus.oasis.io/v1/sapphire/rofl_apps?limit=1000", publisher: "Oasis", date: "2026-11-23" }
  - { title: "Dstack: A Zero Trust Framework for Confidential Containers", url: "https://arxiv.org/abs/2509.11555", publisher: "arXiv", date: "2025-09" }
  - { title: "TeeDAO: A Decentralized Autonomous Organization for Heterogeneous TEEs", url: "https://arxiv.org/abs/2606.04912", publisher: "arXiv", date: "2026-06-03" }
  - { title: "The Forking Way: When TEEs Meet Consensus", url: "https://arxiv.org/abs/2412.00706", publisher: "arXiv", date: "2024-12" }
  - { title: "Characterizing Trust Boundary Vulnerabilities in TEE Container Systems: An Empirical Study", url: "https://arxiv.org/abs/2508.20962", publisher: "Proc. ACM Softw. Eng. (FSE)", date: "2026-07" }
  - { title: "SoK: A cloudy view on trust relationships of CVMs -- How Confidential Virtual Machines are falling short in Public Cloud", url: "https://arxiv.org/abs/2503.08256", publisher: "arXiv", date: "2025-03" }
---

ROFL mainnet launched on 2 July 2025. An app's policy, stake and admin live on Oasis Sapphire. Instances prove their enclave identity and receive keys from a decentralised key manager. Providers list machines; apps rent them and pay on-chain.[^docs][^launch]

On 23 November 2026 the public Nexus API listed 184 registered apps and 8 with running instances. Three marketplace providers were listed; the Oasis Protocol Foundation hosted almost all of the running machines.[^nexus]

## The key manager is the organ to watch

ROFL's pattern, attested instances receiving keys from a contract-governed key manager, is shared with other confidential-container systems. The dstack paper (September 2025) describes a zero-trust framework for confidential containers in which keys are released to workloads according to policy tied to attestation.[^dstack2] TeeDAO (June 2026) addresses the next step, a committee of heterogeneous TEEs whose membership changes by attestation and whose secrets are recovered and reshared as the committee changes, on Intel SGX, TDX and Hygon CSV.[^teedao3] For an organism renting ROFL machines, the question is whether the key manager and the machines under it depend on one vendor or several.

## What the research says about TEE-backed platforms

**Forking by rollback or cloning.** Wilde and colleagues (December 2024) analysed 29 proposals for TEE-based blockchains and identified four broad ways of connecting TEEs with consensus. They describe forking an enclave by rolling it back to an earlier state or by cloning the instance, and note that a system protected against rollback may still be open to forking by cloning. They report previously undocumented forking attacks on three production TEE-based blockchains, Ten, Phala and the Secret Network, and disclosed countermeasures to their developers. They also cite earlier work on privacy leaks in Phala, Ten, Oasis and the Secret Network caused by a potentially malicious operating system observing enclave accesses to an external encrypted database or enclave page faults.[^forking4] For a ROFL app, the state it keeps outside the enclave and the number of instances that can run are part of what decides whether two copies can act as one.

**The container layer.** TEE containers such as Gramine, Occlum and Mystikos run unmodified applications inside a TEE, which makes them easier to use but adds software to the trusted boundary. Liu and colleagues (FSE 2026) studied the trust boundaries of TEE container systems and found six attack vectors and twelve previously unknown vulnerabilities, including memory corruption, rollback and denial of service, three of them assigned CVEs; the vendors confirmed the risks, and the examples had been fixed, mitigated, discussed or made public.[^tcon] ROFL runs apps as containers in TEEs, so the container runtime is one more layer an organism renting a ROFL machine relies on.

**Who controls the trusted stack.** A 2025 systematisation of confidential VMs in public clouds found that all major cloud providers retain control over critical parts of the trusted software stack and in some cases intervene in remote attestation.[^cloudy4] A platform whose providers are few, as the Nexus snapshot above shows for ROFL, concentrates that control further.

## Reading this specimen by layer

| Layer | What ROFL provides | What the research adds |
|---|---|---|
| Body | Machines listed by marketplace providers | Few providers were running, and one hosted almost all running machines |
| Membrane | TEE isolation of the app | Container runtimes add attack surface at the trust boundary[^tcon] |
| Keys | Key manager releases keys to attested instances | Key release ties identity to attestation; membership change is handled by designs such as TeeDAO |
| State | App state on-chain and off-chain | Rollback and cloning can fork enclave state[^forking4] |

[^forking4]: Wilde et al., "The Forking Way: When TEEs Meet Consensus", arXiv:2412.00706, 2024. <https://arxiv.org/abs/2412.00706>
[^tcon]: Liu et al., "Characterizing Trust Boundary Vulnerabilities in TEE Container Systems: An Empirical Study", Proc. ACM Softw. Eng. 3, FSE, 2026, arXiv:2508.20962. <https://arxiv.org/abs/2508.20962>
[^cloudy4]: "SoK: A cloudy view on trust relationships of CVMs", arXiv:2503.08256, 2025. <https://arxiv.org/abs/2503.08256>

[^dstack2]: "Dstack: A Zero Trust Framework for Confidential Containers", arXiv:2509.11555, 2025. <https://arxiv.org/abs/2509.11555>
[^teedao3]: Xu et al., "TeeDAO: A Decentralized Autonomous Organization for Heterogeneous TEEs", arXiv:2606.04912, 3 Jun 2026. <https://arxiv.org/abs/2606.04912>

[^launch]: Oasis, ROFL mainnet launch, 2 Jul 2025. <https://oasis.net/blog/rofl-mainnet-launch>
[^docs]: Oasis, ROFL documentation. <https://docs.oasis.io/build/rofl/>
[^nexus]: Oasis Nexus API, ROFL apps, recorded 23 Nov 2026. <https://nexus.oasis.io/v1/sapphire/rofl_apps?limit=1000>
