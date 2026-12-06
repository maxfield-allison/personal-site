---
title: Vacancyd
summary: Lets an inference service borrow capacity while checking the computer owner's policy and available resources. When lending isn't allowed, the caller gets a refusal it can handle.
lead: I wanted other machines to borrow my workstation's spare GPU capacity while I was away. Vacancyd checks my policy and what's free. If a request can't run, it tells the caller why.
description: Why Vacancyd separates owner permission from resource capacity, how admission and reclaim work and what Maxfield Allison tested on his workstation.
eyebrow: Resource admission · Open source
kind: Resource admission
role: I designed the policy and architecture, directed agent implementation, and tested owner presence, lock/unlock and upgrades on my workstation.
studyRole: I defined the problem, owner policy and architecture, directed agents implementing code, tests and documentation, and approve releases. I installed and used it on my workstation, including owner lock/unlock and upgrade behavior.
stack:
- Admission service
- Owner console
- Dedicated inference backend
- Windows and Linux delivery
links:
- label: Product
  url: https://vacancyd.com
- label: GitHub
  url: https://github.com/maxfield-allison/vacancyd
- label: Documentation
  url: https://docs.vacancyd.com
- label: Get v1.0.0
  url: https://github.com/maxfield-allison/vacancyd/releases/tag/v1.0.0
  secondary: true
- label: Source reference
  url: /images/projects/vacancyd-console-example.jpg
  secondary: true
- label: See it explained in the Workshop
  url: https://workshop.probablyfine.dev/vacancyd.html
  secondary: true
  untracked: true
license: https://www.apache.org/licenses/LICENSE-2.0
signal: live
state: Released · v1.0.0
glance:
  kind: gate
  caption: Each request passes through owner-policy and resource checks before reaching a dedicated inference backend; refusals return a reason and retry guidance.
  tracks:
  - steps:
    - title: AI services
      lines:
      - Ask to borrow compute
    - title: Vacancyd
      lines:
      - Does the owner's policy allow it?
      - Is there GPU memory, system memory and CPU?
      key: true
    - title: The answer
      lines:
      - Admitted to the workstation's GPU
      - 503 with a reason and Retry-After
  facts:
  - value: '2'
    label: questions per request, permission and capacity
  - value: '3'
    label: ways to return control to the owner
problem: I had AI workloads in the lab and a powerful workstation GPU that was sometimes available. Borrowing it made sense, but the workstation still belonged to the person using it. Free memory alone couldn't tell a service whether it should start work, or what should happen when the owner returned.
outcome: Vacancyd makes borrowing an explicit admission decision, with owner controls and a refusal callers can handle. It provides released Windows and Linux routes while keeping fallback, reclaim behavior and network placement part of the design. The result is conditional access to spare capacity, with the local user's authority represented in the request path.
featured: true
order: 3
date: 2026-10-27
draft: false
---

## Problem

I had AI workloads in the lab and a powerful workstation GPU that was sometimes available. Borrowing it made sense, but the workstation still belonged to the person using it. Free memory alone couldn't tell a service whether it should start work, or what should happen when the owner returned.

## Two conditions before work starts

Vacancyd sits in front of a dedicated inference service. It checks owner policy alongside GPU memory, system memory and CPU capacity. Those conditions are separate: a computer can have room for a request while its owner has decided it shouldn't lend anything.

When admission is refused, the caller receives HTTP 503 with a reason and Retry-After. The caller needs another backend or a way to wait. Borrowed capacity remains conditional, so it can't be treated as guaranteed service capacity just because the gate was open earlier.

On Windows, Vacancyd distinguishes the owner's GPU activity from the borrowed work. Otherwise inference could trigger the condition that causes the tool to refuse its own traffic. The owner console shows capacity and status and offers a way to pause lending.

## Decide what return means

Stopping new admissions doesn't answer what should happen to work already running. The default reclaim policy gives it a limited completion window. Immediate cancellation and unbounded completion are alternatives, each with different consequences for the owner and borrower.

A disconnected client also doesn't prove that computation has stopped or GPU memory has been released. That distinction needs to stay visible in documentation and testing. The policy is only useful if the backend's behavior is understood well enough to support it.

I tested the tool on my workstation, including lock/unlock and upgrade behavior. Agents implemented the service and supporting work under my direction. My responsibility includes choosing the policy and checking the experience of the person whose machine is being borrowed.

## Keep the gate in the actual path

Borrowers mustn't be able to bypass Vacancyd and reach the dedicated inference server directly. Release v1.0.0 has no built-in TLS. Those are deployment constraints, not details to leave until after an installation is exposed.

The documented release supports Windows x86-64 and Linux x86-64 routes, including signed Windows delivery, Linux packages, containers and an owner console. Linux ARM64 is preview; macOS is unsupported. Linux activity detection is narrower than Windows.

Documented backends include Ollama, ComfyUI, Chatterbox TTS, llama.cpp and OpenAI-compatible servers. Their capabilities differ, so an adapter name doesn't establish identical behavior across them.

## Outcome

Vacancyd makes borrowing an explicit admission decision, with owner controls and a refusal callers can handle. It provides released Windows and Linux routes while keeping fallback, reclaim behavior and network placement part of the design. The result is conditional access to spare capacity, with the local user's authority represented in the request path.
