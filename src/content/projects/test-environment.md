---
title: Enterprise test environment
summary: Won approval for a smaller, representative test environment for an enterprise platform, with matching routing and load balancing and a cost model for intermittent use.
lead: We needed somewhere to test production routing and load balancing. I made the case for smaller regional environments that could reproduce that behavior and be run when needed. The proposal was approved.
description: How Maxfield Allison developed and coordinated an approved Azure test-environment proposal, with representative routing, costed operating modes and clear delivery limits.
eyebrow: Business case · Requirements · Architecture coordination
kind: Business case and architecture
role: I owned the business case, requirements, sizing and coordination across three organizations. Platform teams owned provisioning; approval was the endpoint of this study.
studyRole: I owned the proposal, sizing, business case and coordination across three organizations. Platform teams owned resource provisioning. This account ends at approval and does not claim the environment was delivered or running.
stack:
- Microsoft Azure
- Regional clusters
- Load balancing
- Routing
- Controlled access
links: []
signal: done
state: Approved design · Provisioning remained ahead
glance:
  kind: before-after
  caption: Five months took the proposal from an identified production-testing gap to an approved two-cluster design; provisioning remained a later step.
  tracks:
  - name: Before
    steps:
    - title: A change
      lines:
      - Upgrades, routing, service accounts
    - title: Production
      lines:
      - Thousands of devices
  - name: Approved
    steps:
    - title: A change
    - title: Test environment
      lines:
      - A smaller copy of two regional clusters
      - Same load balancer and routing
      key: true
    - title: Production
  facts:
  - value: 5 months
    label: first email to approval
  - value: '3'
    label: organizations involved
  - value: '3'
    label: ways the running cost was priced
featured: true
order: 6
date: 2025-03-01
draft: false
---

## Problem

At the time of this project, the production platform operated across three regions without a mirrored non-production environment. Upgrades, routing changes and service-account work needed a safer place to be evaluated. I proposed a smaller environment that preserved the relevant behavior without expanding my authority over production.

## Copy the behavior that matters

The point wasn't to duplicate every production resource at full size. It was to preserve enough of the architecture to make a test meaningful. That meant matching load balancing and routing while using smaller resources and controlled access.

I defined requirements and sizing and coordinated the proposal with the teams who would provision and secure it. My role as application owner gave me responsibility for describing the problem and carrying the design forward. It didn't make me the owner of every cloud or network layer involved.

The final approved scope mirrored two regional clusters. That is smaller than the three-region production environment of the time, and it should be described that way. The four-region figure in my current professional profile belongs to a later state of the platform.

## Make intermittent use a costed option

A test environment doesn't necessarily need to run continuously. I compared continuous operation, roughly forty hours a month and a deallocated-idle mode. The continuous estimate was in the single-digit thousands per month; stopping between runs reduced it substantially.

I also discussed professional services against an internal build. These choices made the business case concrete: what would run, who would build it and how much of the month the resources actually needed to stay allocated.

The evidence doesn't establish an exact savings figure or financial return. It establishes that those modes were costed and used to support a decision. I wouldn't want a proposal estimate to become a realized saving through a stronger headline.

## Carry it to a decision

The first proposal email went out in October. A cost estimate followed in December, with design, runbook and status material supplied in February. Approval came in March: five months from the first email, involving three organizations.

That elapsed time is part of the work. The design needed to be understandable to people with different responsibilities, and the boundaries needed to remain intact while the proposal moved through them. A diagram alone wouldn't have resolved the budget and ownership questions.

## Outcome

The proposal secured approval for two smaller regional clusters with representative load balancing and routing. I owned the business case, requirements, sizing and coordination. Provisioning remained with the platform teams and was still ahead at the end of this account. Approval is the demonstrated result; a delivered test service would require later evidence.
