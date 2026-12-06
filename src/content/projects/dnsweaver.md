---
title: dnsweaver
summary: Keeps DNS records aligned with services and infrastructure through separate source and provider integrations, using DNS ownership records to keep track of what it may change.
lead: My containers changed more often than I wanted to update Technitium and Cloudflare by hand. I designed dnsweaver to give service discovery and DNS providers their own adapters. It tracks record ownership in DNS itself.
description: Why Maxfield Allison designed dnsweaver around separate sources and DNS providers, how ownership works and what outside use and security maintenance changed.
eyebrow: DNS reconciliation · Open source
kind: DNS reconciliation
role: I designed and maintain the product, direct agent implementation and approve releases. Outside contributors have extended it for their own environments.
studyRole: I defined the product and architecture, directed agents implementing code, reviews and tests, and approve releases. I use and maintain it. Outside contributors have added capabilities for their environments; their contributions are part of the project's development.
stack:
- Source adapters
- Reconciliation engine
- Provider adapters
- DNS TXT ownership records
links:
- label: GitHub
  url: https://github.com/maxfield-allison/dnsweaver
- label: Read the documentation
  url: https://github.com/maxfield-allison/dnsweaver/blob/v3.5.1/README.md
  secondary: true
- label: See v3.5.1
  url: https://github.com/maxfield-allison/dnsweaver/releases/tag/v3.5.1
  secondary: true
- label: Read security advisories
  url: https://github.com/maxfield-allison/dnsweaver/security/advisories
  secondary: true
- label: Related writing
  url: https://probablyfine.dev/blog/why-i-built-dnsweaver
  secondary: true
- label: See it explained in the Workshop
  url: https://workshop.probablyfine.dev/dnsweaver.html
  secondary: true
  untracked: true
signal: live
state: Maintained · v3.5.1
studyState: Maintained · Release reference v3.5.1
glance:
  kind: fan
  caption: Service sources feed one reconciliation engine, which manages records through provider adapters and tracks ownership with DNS TXT records.
  tracks:
  - steps:
    - title: 7 sources
      lines:
      - Traefik
      - Caddy
      - nginx-proxy
      - Native labels
      - Kubernetes
      - Proxmox VE
      - Incus
    - title: dnsweaver
      lines:
      - Reconciles records to match
      - Changes owned records by default
      key: true
    - title: 12 providers at v3.5.1
      lines:
      - Technitium
      - Pi-hole
      - AdGuard
      - Cloudflare
      - and 8 more
  facts:
  - value: '7'
    label: sources read
  - value: '12'
    label: DNS providers written
featured: true
order: 1
date: 2026-01-15
draft: false
---

## Problem

I was keeping internal Technitium DNS and external Cloudflare DNS aligned with services in my lab. Containers changed names, addresses and lifetimes, and each change could leave another record to fix. I wanted the service configuration to supply the information instead of maintaining a second account of it by hand.

The important distinction was between finding the desired records and writing them. A service source knows something about a workload. A DNS provider knows how to manage records in a particular system. I didn't want adding one to require rebuilding the other.

## A boundary that could grow

dnsweaver puts those two integration points around one reconciliation engine. It can read hostnames from reverse-proxy labels, native labels and infrastructure sources. Technitium and Cloudflare were the original need; providers such as Pi-hole and AdGuard Home make different environments possible. Internal and external answers can derive from the same labels.

At v3.5.1, the release documents seven sources and twelve providers. That is a versioned description of coverage. It doesn't mean every combination has the same behavior or removes the need to read the configuration for your environment.

Ownership lives in DNS TXT records. This lets the service keep track of the records it owns without requiring a separate persistent state database for that purpose. By default it changes owned records; configuration can change that behavior. That boundary matters when a DNS zone contains records maintained by other people or tools.

## Other environments changed the priorities

I initially focused on containers because they changed more often than my Proxmox machines. Proxmox was a different priority for people using the tool elsewhere. An outside contributor added hostname overrides through tags and improved network-interface address selection.

The maintainer of incus-compose also asked about reading the labels that tool writes. We collaborated on support, and I directed agents to build a test environment. These were useful tests of the separation between a source and a provider: the original problem was mine, but the architecture needed to accommodate someone else's.

## Maintenance includes the awkward parts

An outside security report in October identified credentials appearing in errors. I directed a wider provider audit, which found a second instance, and agents implemented fixes and tests. I approved the releases and advisories.

Preventing another exposure was only part of the response. The guidance also covers older logs and configurations. A corrected version doesn't erase a secret that may already have been written somewhere else. The public advisories are the place to check the affected scope and recovery instructions.

## Outcome

dnsweaver became a maintained tool used beyond my own lab, with individual contributions extending its integrations. I still own product and release decisions, and agents still implement much of the work. The useful result is a repeatable way to reconcile DNS, with explicit ownership and public documentation of its limits.
