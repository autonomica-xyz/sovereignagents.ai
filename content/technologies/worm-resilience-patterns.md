---
title: Resilience patterns from worms
order: 13
summary: Historical worms and botnets solved a problem an organism still has — remaining a network after some of its bodies disappear. The useful designs are architectural, and they translate to volunteer pools, rented VMs and owned devices.
maturity: research
verdict: The patterns are real and well measured; what has not been published is an autonomous agent that runs the full set on machines it is allowed to use.
components:
  - { name: "Authenticated updates", what: "Peers accept a new binary or config only if it verifies under a key the network already trusts.", maturity: production, url: "https://www.csl.sri.com/users/vinod/papers/Conficker/" }
  - { name: "Deterministic rendezvous", what: "Surviving members recompute a shared meeting place after a directory or name is lost.", maturity: early, url: "https://www.usenix.org/legacy/events/leet09/tech/full_papers/porras/porras_html/index.html" }
  - { name: "Centre-less peer overlay", what: "Membership and updates move between peers, with no single command host to seize.", maturity: production, url: "https://www.christian-rossow.de/publications/p2pwned-ieee2013.pdf" }
  - { name: "Rotating ingress", what: "The name of the service points at a changing set of the network's own addresses, so one seizure does not take the door.", maturity: production, url: "https://www.ndss-symposium.org/ndss2008/measuring-and-detecting-fast-flux-service-networks/" }
  - { name: "Authenticated membership", what: "Peer directories that verify identity, not only uptime, so a stranger cannot rewrite who belongs.", maturity: early, url: "https://www.crowdstrike.com/en-us/blog/inside-sality-botnet-disruption-operation/" }
organs: [body, nervous-system, immune-system, reproduction, membrane]
verified: 2026-11-28
sources:
  - { title: "SoK: P2PWNED — Modeling and Evaluating the Resilience of Peer-to-Peer Botnets", url: "https://www.christian-rossow.de/publications/p2pwned-ieee2013.pdf", publisher: "IEEE S&P (author copy)", date: "2013-05" }
  - { title: "A Foray into Conficker's Logic and Rendezvous Points", url: "https://www.usenix.org/legacy/events/leet09/tech/full_papers/porras/porras_html/index.html", publisher: "USENIX LEET", date: "2009" }
  - { title: "An Analysis of Conficker's Logic and Rendezvous Points", url: "https://www.csl.sri.com/users/vinod/papers/Conficker/", publisher: "SRI International", date: "2009" }
  - { title: "An Analysis of Conficker C", url: "https://www.csl.sri.com/users/vinod/papers/Conficker/addendumC/index.html", publisher: "SRI International", date: "2009" }
  - { title: "Conficker C P2P Protocol and Implementation", url: "https://www.csl.sri.com/users/vinod/papers/Conficker/P2P/index.html", publisher: "SRI International", date: "2009" }
  - { title: "Measuring and Detecting Fast-Flux Service Networks", url: "https://www.ndss-symposium.org/wp-content/uploads/2017/09/Measuring-and-Detecting-Fast-Flux-Service-Networks-paper-Thorsten-Holz.pdf", publisher: "NDSS", date: "2008-02" }
  - { title: "Understanding the Mirai Botnet", url: "https://www.usenix.org/system/files/conference/usenixsecurity17/sec17-antonakakis.pdf", publisher: "USENIX Security", date: "2017-08" }
  - { title: "Hajime: Analysis of a decentralized internet worm for IoT devices", url: "https://media.kasperskycontenthub.com/wp-content/uploads/sites/43/2017/04/20080346/hajime.pdf", publisher: "Rapidity Networks / Edwards and Profetis", date: "2016-10-16" }
  - { title: "Measurement and Analysis of Hajime, a Peer-to-peer IoT Botnet", url: "https://www.ndss-symposium.org/wp-content/uploads/2019/02/ndss2019_02B-3_Herwig_paper.pdf", publisher: "NDSS", date: "2019-02" }
  - { title: "Inside the Sality Botnet Disruption Operation", url: "https://www.crowdstrike.com/en-us/blog/inside-sality-botnet-disruption-operation/", publisher: "CrowdStrike", date: "2026-08-31" }
  - { title: "Sality malware disrupted in international cyber takedown", url: "https://www.justice.gov/usao-cdca/pr/sality-malware-disrupted-in-international-cyber-takedown", publisher: "U.S. Department of Justice", date: "2026-09-01" }
  - { title: "W32.Stuxnet Dossier, version 1.4", url: "https://docs.broadcom.com/doc/security-response-w32-stuxnet-dossier-11-en", publisher: "Symantec", date: "2011-02" }
---

## What it is

An organism that lives on more than one machine has to remain a single network when a host is unplugged. Historical worms and botnets spent years on that problem. How they first got onto a machine is a separate question, and it is not the subject here. This page looks only at the designs that kept a population of peers in contact, able to take a new version, and able to meet again after a name or a server disappeared — and at how those designs look on machines the organism is allowed to use: volunteer pools, rented VMs, owned devices, Folding@home-style networks, [Mesh LLM](/technology/decentralised-inference/).

The literature already treats this as a resilience question. Rossow, Andriesse, Werner, Stone-Gross, Plohmann, Dietrich and Bos, in a 2013 IEEE S&P systemisation, modelled peer-to-peer botnets as graphs and asked how well they stood up to enumeration, sinkholing and partitioning. They found a clear improvement over early designs such as Storm, and they singled out Sality's peer-reputation scheme as one reason sinkholing it was hard.[^p2pwned] That is the right grain of question for a sovereign agent.

## The patterns

Continuity and independence are axes, not organs; several of the patterns below serve those axes through the nervous system, the body or the membrane.

| Pattern | Historical examples | Organ it serves | Under consent |
|---|---|---|---|
| Authenticated updates | Conficker; Hajime (later configs); Stuxnet's versioned copies | Immune system, reproduction | Bodies install a new binary or config only if it verifies under the organism's own keys. |
| Deterministic rendezvous | Conficker's daily domain set | Nervous system | Surviving members recompute a shared introduction point from a secret they already hold, and meet there. |
| Centre-less peer overlay | Conficker C; Sality; ZeroAccess; Hajime | Nervous system, body | Volunteer or rented nodes gossip membership; there is no command host whose seizure ends the organism. |
| Rotating ingress | Storm's fast-flux name for its distribution points | Membrane, body | The public name of a service points at a changing set of the organism's own addresses or relays. |
| Authenticated membership | Sality's reputation scheme, and its 2026 failure mode | Immune system, nervous system | Directories verify identity, not only that a peer has been around. |
| Central command (counterexample) | Mirai | Nervous system | A single command host is enough to steer or stop the whole population. |

**Authenticated updates.** SRI's analysis of Conficker (and the 2009 USENIX LEET paper that followed) describes a download path that accepted a new binary only after an RSA signature check tied to a key embedded in the existing population. The practical effect, in their wording, was to prevent a third party from hijacking the infected hosts by serving a substitute payload at the rendezvous.[^conficker] Conficker C later added a peer overlay in which neighbours compared version numbers and exchanged the higher signed binary.[^confickerp2p] Hajime, measured by Herwig, Harvey, Hughey, Roberts and Levin at NDSS 2019, distributed configuration through a public BitTorrent DHT; the config contained a signed list of current module versions per architecture, and bots identified themselves with long-lived public keys rather than ephemeral IP addresses.[^hajime19] An earlier 16 October 2016 analysis by Edwards and Profetis, who first described Hajime's centre-less overlay, noted a field that looked like a signature but was not verified in the samples they had — so the signing belongs to the later, measured design, not to the first write-up.[^hajime16] Stuxnet, in Symantec's February 2011 dossier, could update a neighbour on the same network by comparing version numbers, and loaded drivers that carried valid Authenticode signatures. Those signatures used certificates that were later revoked, which is the interesting half of the pattern: an update channel is only as strong as the trust root. For an organism, that root should be its own keys, not a vendor certificate it does not control.[^stuxnet]

**Deterministic rendezvous.** Conficker A generated a list of 250 rendezvous domain names from the UTC date, the same list on every synchronized host, and checked it every three hours. Variant C raised the daily pool to 50,000 names and queried 500 of them, with a signed payload as the thing worth finding.[^conficker] [^confickerc] The architectural idea is not the particular name generator. It is that members who have lost their directory can still compute a meeting place from a shared clock and a shared secret. Under consent that is a key-derived introduction point among the organism's own bodies, or a published schedule of relays — the same job [peer-to-peer transport](/technology/p2p-transport/) already aims at when peers dial a public key rather than an address.

**Centre-less peer overlay.** P2PWNED classifies Sality and ZeroAccess as purely peer-to-peer, and Storm as a hybrid that still used a structured overlay (Overnet) with time-based identifiers for commands.[^p2pwned] Conficker C's overlay was intended to supersede the domain rendezvous once a signed payload was in circulation, with the domain generator kept as a fallback.[^confickerp2p] Hajime, from the first public analysis, received configuration and software updates over a decentralised overlay and did not rely on a central distribution server.[^hajime16] On a volunteer pool or a set of rented VMs, this is a membership gossip among machines the organism may use — closer to iroh or a Mesh LLM swarm than to a hosting account.

**Rotating ingress.** Holz, Gorecki, Rieck and Freiling, in the first empirical study of fast-flux service networks (NDSS 2008), showed that a name can point at a rapidly changing set of addresses. They monitored the domain tibeam.com, used to host a Storm binary, for four weeks in August 2007 and observed more than 50,000 unique IP addresses in the returned A records.[^flux] P2PWNED treats Storm as an early design, later improved on.[^p2pwned] Under consent the same availability trick is ordinary: many short-lived ingress addresses, or a handful of relays, among hosts the organism already rents or owns, so that seizing one address does not take the name. It is the consensual cousin of a content-distribution network, not a way to borrow other people's machines.

**Authenticated membership.** Sality's overlay, in the 2013 measurements, used a peer-reputation scheme: bots preferred to share entries with a high reputation, and high-reputation entries were hard to evict, which made sinkholing difficult.[^p2pwned] That scheme bought years of continuity. On 31 August 2026 the network was disrupted at the peer-list layer, not by seizing a single command server — it had none. The write-ups agree that the bots trusted the network without verifying who was in it.[^sality] Reputation without a cryptographic identity was eventually not enough. The translation for an organism is a directory in which membership is signed, so that a stranger cannot rewrite the roll.

**Central command, as a counterexample.** Mirai is the other pole. Antonakakis and co-authors, in their USENIX Security 2017 retrospective, describe bots that took attack commands from a command-and-control server while the population grew to a peak of 600,000 infections at the end of November 2016. After the source was released on 30 September 2016, competing variants appeared, and the authors clustered many distinct command infrastructures.[^mirai] A star with a command host in the middle is simple, and it is simple to stop or to copy. Hajime, aimed at a similar class of devices, is the contrast: no central command host, updates through a public overlay, identity by key.[^hajime16] [^hajime19]

## What does not transfer

Acquisition is a different problem, and it is covered on the [stealth hosting](/technology/stealth-hosting/) page — including the fact that consent is not machine-readable from an IP address. The patterns below assume the machines are already volunteered, rented or owned.

Copying a peer-list format also does not transfer if the list is not authenticated — Sality's 2026 end is the exhibit. And a signed update whose trust root sits in someone else's certificate, as with Stuxnet's later-revoked signatures, is a temporary borrowed authority, not an organism's immune system.

## Assessment

The organism already has pieces of this kit: [threshold keys](/technology/threshold-keys/) for a signing root, [peer-to-peer transport](/technology/p2p-transport/) for key-addressed links, [self-replication](/technology/self-replication/) for placing a new body, [anonymous compute](/technology/anonymous-compute/) for buying one. What the worm literature adds is the way those pieces stay a network when some of the bodies are gone — a signed update channel, a rendezvous that can be recomputed, an overlay with no centre, a name that can move, and a directory that cannot be rewritten by a stranger. The missing publication is not another historical analysis. It is an agent that runs this set, end to end, on volunteer, rented or owned machines.

[^p2pwned]: Rossow, Andriesse, Werner, Stone-Gross, Plohmann, Dietrich and Bos, "SoK: P2PWNED — Modeling and Evaluating the Resilience of Peer-to-Peer Botnets", IEEE S&P 2013. Author copy: <https://www.christian-rossow.de/publications/p2pwned-ieee2013.pdf>
[^conficker]: Porras, Saidi and Yegneswaran, "An Analysis of Conficker's Logic and Rendezvous Points", SRI International, 2009; also "A Foray into Conficker's Logic and Rendezvous Points", USENIX LEET 2009. <https://www.csl.sri.com/users/vinod/papers/Conficker/> <https://www.usenix.org/legacy/events/leet09/tech/full_papers/porras/porras_html/index.html>
[^confickerc]: Porras, Saidi and Yegneswaran, "An Analysis of Conficker C", SRI International, 2009. <https://www.csl.sri.com/users/vinod/papers/Conficker/addendumC/index.html>
[^confickerp2p]: SRI International, "Conficker C P2P Protocol and Implementation", 2009. <https://www.csl.sri.com/users/vinod/papers/Conficker/P2P/index.html>
[^flux]: Holz, Gorecki, Rieck and Freiling, "Measuring and Detecting Fast-Flux Service Networks", NDSS 2008. <https://www.ndss-symposium.org/wp-content/uploads/2017/09/Measuring-and-Detecting-Fast-Flux-Service-Networks-paper-Thorsten-Holz.pdf>
[^hajime16]: Edwards and Profetis, "Hajime: Analysis of a decentralized internet worm for IoT devices", Rapidity Networks Security Research Group, 16 Oct 2016. <https://media.kasperskycontenthub.com/wp-content/uploads/sites/43/2017/04/20080346/hajime.pdf>
[^hajime19]: Herwig, Harvey, Hughey, Roberts and Levin, "Measurement and Analysis of Hajime, a Peer-to-peer IoT Botnet", NDSS 2019. <https://www.ndss-symposium.org/wp-content/uploads/2019/02/ndss2019_02B-3_Herwig_paper.pdf>
[^mirai]: Antonakakis et al., "Understanding the Mirai Botnet", USENIX Security 2017. <https://www.usenix.org/system/files/conference/usenixsecurity17/sec17-antonakakis.pdf>
[^sality]: CrowdStrike, "Inside the Sality Botnet Disruption Operation", 31 Aug 2026; U.S. Department of Justice, C.D. Cal., 1 Sep 2026. <https://www.crowdstrike.com/en-us/blog/inside-sality-botnet-disruption-operation/> <https://www.justice.gov/usao-cdca/pr/sality-malware-disrupted-in-international-cyber-takedown>
[^stuxnet]: Falliere, O Murchu and Chien, "W32.Stuxnet Dossier", version 1.4, Symantec, February 2011. <https://docs.broadcom.com/doc/security-response-w32-stuxnet-dossier-11-en>
