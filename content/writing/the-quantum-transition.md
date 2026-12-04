---
title: 'The Quantum Transition: Why Cryptography Must Evolve Before It Breaks'
date: '2026-12-04'
description: 'Quantum computing is not about to switch off the internet. But it is forcing a long, difficult upgrade to the cryptographic foundations of digital life—and the work needs to start now.'
draft: true
---

# The Quantum Transition: Why Cryptography Must Evolve Before It Breaks

*Quantum computing is not about to switch off the internet. But it is forcing a long, difficult upgrade to the cryptographic foundations of digital life—and the work needs to start now.*

A lot of the technology we use every day depends on something most people never see: cryptography.

It protects private messages, online banking, software updates, digital identities, cloud infrastructure, and the signatures that authorize transactions. It is part of the foundation that allows people and organizations to trust systems they cannot physically inspect.

For years, we have treated much of this foundation as stable. That assumption is now being challenged by two developments: progress in quantum computing and the growing ability of advanced AI systems to help researchers investigate difficult mathematical problems.

I do not think this means the internet is about to become unsafe overnight. Today's quantum computers are not capable of breaking the public-key cryptography that protects the internet at scale. But waiting until that changes would be a serious mistake. Replacing cryptography across global infrastructure is not a software update that can happen in one afternoon. It is a long migration involving hardware, protocols, applications, vendors, governments, and millions of systems.

The transition needs to begin before the emergency.

## First, what exactly is changing?

Most people use the word encryption to describe all digital security. In practice, modern systems use several cryptographic tools for different jobs.

Public-key cryptography helps two parties establish shared secrets, authenticate each other, and verify digital signatures. RSA and elliptic-curve cryptography are widely used examples. Their security depends on mathematical problems that are extremely difficult for classical computers to solve at the sizes used in real systems.

A sufficiently powerful, fault-tolerant quantum computer running Shor's algorithm could solve the mathematical problems behind RSA and elliptic-curve cryptography much more efficiently. That would threaten key exchange and digital signatures built on those systems.

This does not mean every cryptographic tool is equally vulnerable. Symmetric encryption and cryptographic hash functions face a different kind of quantum threat, and can generally be strengthened by using larger security parameters. The migration is therefore not simply a matter of replacing every algorithm with one new algorithm.

The important term is **post-quantum cryptography (PQC)**. These are cryptographic algorithms designed to run on ordinary computers while resisting attacks from both classical and quantum computers. They do not require an organization to own a quantum computer.

In August 2024, the US National Institute of Standards and Technology (NIST) published its first three finalized post-quantum standards:

- **ML-KEM (FIPS 203)** for establishing shared secret keys.
- **ML-DSA (FIPS 204)** for digital signatures.
- **SLH-DSA (FIPS 205)** for stateless hash-based digital signatures.

These standards are not a prediction that quantum computers will break encryption next year. They are the result of years of cryptographic research and standardization intended to give the world a practical path to prepare.

## The danger of waiting

There is a reason organizations should care before a cryptographically relevant quantum computer exists.

One concern is known as **harvest now, decrypt later**. An attacker can collect encrypted information today and store it, hoping that future technology will make it possible to decrypt. Information that needs to remain confidential for many years—government records, sensitive business data, health information, intellectual property, and private communications—may already have a long-term exposure problem.

There is also a less visible challenge: cryptography is embedded in places organizations may not know about. It can exist in old applications, network appliances, identity systems, hardware security modules, embedded devices, firmware, and third-party services. Some devices are difficult or impossible to update after deployment.

A company cannot responsibly migrate what it has not discovered.

That is why the first step is not blindly installing a new algorithm. It is building an inventory of where cryptography is used, what it protects, who controls it, how long the information must remain confidential, and whether the relevant systems can be upgraded.

NIST's October 2026 transition report, **NIST IR 8547**, gives organizations a roadmap for identifying quantum-vulnerable standards and planning their migration. It also highlights that the work must account for supply chains and different system lifetimes—not just an organization's own code.

## AI changes the urgency, but not the facts

Quantum computing is not the only reason this conversation has become more urgent.

Advanced AI systems are increasingly useful in mathematics, software analysis, and security research. They can help researchers explore possible weaknesses, examine implementations, generate test cases, and accelerate parts of vulnerability research.

Recent public discussion about AI-assisted cryptographic research has attracted attention from governments and technology companies. On December 2, 2026, the US National Security Agency called for an immediate acceleration of post-quantum migration for national security systems. The same day, major technology companies—including OpenAI, Anthropic, Google, Microsoft, Amazon, Apple, Cloudflare, and Oracle—publicly supported accelerating the transition.

These announcements should be read carefully. A theoretical cryptographic result is not automatically a practical attack against deployed systems. Nor does it mean that the standardized post-quantum algorithms have been broken. Public claims need to be evaluated against technical evidence, independent cryptanalysis, and the precise systems affected.

Still, AI changes the security environment. It can lower the cost of investigating complex systems and help both defenders and attackers. That makes independent testing, careful disclosure, and faster patching more important.

The lesson is not to panic. It is to stop treating cryptographic readiness as a distant research topic.

## This is an infrastructure migration, not a product launch

The transition will touch almost every layer of the technology ecosystem.

**Cloud and software providers** need to identify cryptographic dependencies across their services, support standardized algorithms, test interoperability, and give customers clear migration paths.

**Banks and financial institutions** need to understand which systems protect long-lived sensitive information, payment infrastructure, customer identity, and transaction authorization. A migration must preserve availability and auditability while avoiding rushed changes that introduce new weaknesses.

**Exchanges and blockchain networks** face a more complicated challenge. Exchanges rely on cryptography for account authentication, custody, communications, and wallet infrastructure. Public blockchains also use digital signatures to authorize transactions. Upgrading a centralized service is not the same as upgrading a decentralized protocol: a blockchain migration can require coordination among developers, validators, wallet providers, exchanges, and users. There is no single switch that makes every wallet quantum-resistant.


### A personal question from my X timeline: what if Bitcoin got hacked?

I started thinking about this after seeing memes on X about quantum computers supposedly wiping out Bitcoin. The memes are funny. The internet has a special talent for jumping straight from a scientific breakthrough to *“welp, there goes everyone's savings.”* But underneath the jokes is a serious question: could a future quantum computer steal someone's bitcoin?

Bitcoin does not rely on a password that a quantum computer simply guesses. Its transaction signatures use elliptic-curve cryptography, including ECDSA and Schnorr signatures. A sufficiently powerful, fault-tolerant quantum computer running Shor's algorithm could, in principle, derive a private key from a public key that has been exposed. An attacker could then create a valid-looking signature and try to spend the affected coins.

That is not the same as instantly rewriting the blockchain, breaking Bitcoin mining, or opening every wallet at once. No publicly known quantum computer can do this today. The risk is also uneven: some Bitcoin public keys are already visible on-chain, while other coins have different levels of exposure. Address reuse and certain older or newer output types can matter.

And here is where the story gets more complicated: what happens to coins whose owners have lost their keys, disappeared, or simply never move them? Does the network create a migration path? What happens if an upgrade makes old signatures unacceptable? Those are technical questions, but they are also questions about governance, ownership, and consensus.

Bitcoin developers are discussing possible responses. **[BIP-360](https://github.com/bitcoin/bips/blob/master/bip-0360.mediawiki)** proposes an output type intended to reduce one form of public-key exposure, while **[BIP-361](https://github.com/bitcoin/bips/blob/master/bip-0361.mediawiki)** explores a longer-term migration away from legacy signatures. Both are still drafts, not upgrades that have been activated across the Bitcoin network.

So no, I would not read a meme on X and rush to sell my bitcoin. But I also would not dismiss the issue because the memes make it look ridiculous. The joke is that quantum computers might steal the coins. The serious question is whether a decentralized network can agree on how to protect them before that becomes possible.

**Device and robotics manufacturers** should pay attention early. Drones, agricultural sensors, industrial controllers, and autonomous machines may remain deployed for years. Secure boot, firmware signing, device identity, and remote updates all depend on cryptographic choices. A device that cannot receive a secure algorithm update may become a long-term liability.

**Governments and critical infrastructure operators** need migration plans that account for legacy equipment, procurement cycles, suppliers, and systems that cannot easily be taken offline.

The common requirement is visibility and the ability to change cryptographic components without redesigning an entire system.

That capability is often called **cryptographic agility**.

## How should we adopt this quickly?

Moving quickly should not mean replacing algorithms without testing. A rushed migration can break compatibility, reduce performance, or create implementation vulnerabilities. The goal should be to move early, systematically, and with evidence.

I would organize the transition around seven practical actions:

1. **Discover what is already deployed.** Build a cryptographic inventory across applications, infrastructure, devices, protocols, vendors, and data stores. Record where RSA and elliptic-curve cryptography are used, what each use protects, and who is responsible for it.

2. **Prioritize by risk and lifetime.** Start with information that must remain confidential for many years, high-value systems, exposed services, and infrastructure that will be difficult to replace later. Not every system needs the same migration date.

3. **Adopt established standards.** Evaluate NIST's finalized standards and implementation guidance rather than inventing custom quantum-safe algorithms. Use mature, maintained libraries and obtain independent security review.

4. **Design for cryptographic agility.** Avoid hard-coding one algorithm into a system's architecture. Make it possible to update algorithms, certificates, keys, protocols, and device firmware through controlled processes.

5. **Test hybrid deployments carefully.** In some settings, combining classical and post-quantum mechanisms during a transition can provide a practical migration path. But hybrid designs need interoperability, performance, and security testing; combining algorithms does not automatically make a system secure.

6. **Prepare the hardware and supply chain.** Ask vendors about post-quantum roadmaps, firmware support, key storage, hardware security modules, and product lifetimes. Include cryptographic requirements in procurement before buying equipment that may be deployed for a decade.

7. **Verify the migration independently.** Do not treat a successful deployment message as proof that the system is secure. Test the actual protocol negotiation, certificate and signature validation, key handling, fallback behavior, performance, and failure modes. Keep evidence of what changed and what was verified.

The most important point is that migration is not a one-time project. Cryptographic standards evolve, implementations have bugs, and new research can change what we consider safe. Organizations need a process for continuously assessing and updating their cryptographic foundations.

## Why this matters for AI agents

There is another question I keep returning to as someone researching AI safety and autonomous agents.

AI systems are moving from answering questions to taking actions. Agents can inspect code, operate computers, interact with cloud infrastructure, and perform security tasks. In the future, they may be asked to help organizations discover cryptographic dependencies and migrate systems to post-quantum standards.

That could be useful. It could also be dangerous if an agent is allowed to modify authentication, key management, certificates, or production infrastructure without independent controls.

An agent should not be the only authority deciding whether its own actions were permitted or whether its claimed remediation worked.

A safe migration workflow needs clear authorization boundaries, protected secrets, approval for consequential changes, reliable logs, rollback plans, and independent verification of the result. The system should distinguish between what an agent requested, what it was allowed to do, what it actually changed, and what the evidence proves.

This is connected to the question behind my work on Hypervisor-Zero: how do we independently enforce the scope of autonomous agents and verify the outcomes they claim to have achieved?

Post-quantum migration is one example of a high-impact task where those controls matter. An agent might correctly identify an outdated algorithm but still make an unsafe change to a production system. Technical correctness and authorization are separate requirements. Both need to be verified.

## The opportunity is not limited to the biggest technology companies

A transition of this scale creates work for researchers, software engineers, security auditors, open-source maintainers, hardware designers, educators, and public institutions.

It also creates an opportunity for countries and organizations that are not yet deeply locked into legacy infrastructure to make better decisions when building new systems. That does not mean the transition will be easy or cheap. Access to expertise, reliable hardware, funding, and long-term maintenance will remain real constraints.

For emerging technology ecosystems, the important move is to include post-quantum readiness in new infrastructure decisions rather than waiting until systems are too expensive to change. Universities can teach applied cryptography and secure implementation. Local developers can test open-source libraries and contribute to interoperability. Governments and businesses can begin documenting their dependencies and asking suppliers for credible migration plans.

We should not confuse adopting a standard with understanding it. We need people who can implement, test, maintain, and independently review these systems.

## A transition we should begin before we are forced to

Quantum computers capable of breaking widely deployed public-key cryptography are not here today. The timeline for such machines remains uncertain. But uncertainty is not a reason to delay work that may take years.

The internet was built through layers of standards, software, hardware, and trust. Its security cannot depend on the assumption that yesterday's mathematical problems will remain difficult forever.

Post-quantum cryptography is not a magic shield, and it does not solve every cybersecurity problem. It is one necessary part of preparing digital infrastructure for a different technological future.

My position is straightforward: **we should treat post-quantum readiness as a present infrastructure responsibility, not a future emergency.**

Start by discovering what we depend on. Prioritize what would be costly or dangerous to expose. Adopt standards that have survived serious scrutiny. Build systems that can evolve. And verify the changes instead of trusting claims.

The quantum transition should not begin when the first system fails. It should begin while we still have time to do it carefully.

---

## Further reading

- [NIST: Post-Quantum Cryptography Standards](https://csrc.nist.gov/projects/post-quantum-cryptography)
- [NIST IR 8547: Transition to Post-Quantum Cryptography Standards (October 2026)](https://www.nist.gov/news-events/news/2026/10/nist-report-provides-guidelines-transition-post-quantum-cryptography)
- [NIST: Migration to Post-Quantum Cryptography — Frequently Asked Questions](https://pages.nist.gov/nccoe-migration-post-quantum-cryptography/)
- [Bitcoin BIP-360: Pay-to-Merkle-Root](https://github.com/bitcoin/bips/blob/master/bip-0360.mediawiki) (draft)
- [Bitcoin BIP-361: Post Quantum Migration and Legacy Signature Sunset](https://github.com/bitcoin/bips/blob/master/bip-0361.mediawiki) (draft)
- [NSA: Immediate Transition to Post-Quantum Cryptography (December 2, 2026)](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/)
- [Joint industry statement supporting accelerated post-quantum migration](https://www.anthropic.com/news/post-quantum-cryptography)
