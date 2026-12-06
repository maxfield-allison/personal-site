---
title: Homelab
summary: 6 Proxmox nodes support a 10-node Kubernetes cluster. I use the lab to run services and find problems worth working on.
lead: When Kubernetes is down, I still need GitLab and the databases. I keep them outside the application cluster, even though they share the compute and storage underneath.
description: How Maxfield Allison operates his home lab, divides configuration responsibilities and thinks about migration, GPU sharing and recovery boundaries.
eyebrow: Infrastructure architecture and operations
kind: Infrastructure operations
role: I operate and troubleshoot the lab with assistance. Agents implement much of the configuration under my direction; I check behavior on the targets.
studyRole: I operate and troubleshoot Linux, networking and virtualization, with agent assistance. Agents implement much of the infrastructure definition and service configuration under my direction. I choose the design, maintain it and check outcomes on the actual systems.
stack:
- Proxmox
- Talos Kubernetes
- Ceph
- OpenTofu
- Ansible
- Argo CD
- Cilium
- Traefik
links:
- label: Interactive walkthrough
  url: https://workshop.probablyfine.dev/homelab.html
  secondary: true
  untracked: true
signal: live
state: Operating · Inventory checked December 3, 2026
glance:
  kind: layers
  caption: On December 3, 2026, 6 Proxmox nodes provided shared compute and Ceph storage for a 10-node Kubernetes cluster and separate development and data services.
  tracks:
  - name: The cluster
    steps:
    - title: Physical hosts
      lines:
      - 6 Proxmox nodes
    - title: Shared foundation
      lines:
      - Compute
      - Ceph storage
      key: true
    - title: Application cluster
      lines:
      - 10 Talos nodes
      - 3 control-plane
  - name: Kept outside Kubernetes
    steps:
    - title: Outside Kubernetes
      lines:
      - GitLab
      - Dedicated databases
    - title: Configuration
      lines:
      - OpenTofu
      - Ansible
      - Argo CD
  facts:
  - value: '10'
    label: Kubernetes nodes
  - value: '6'
    label: Proxmox nodes
  - value: About 50
    label: services moved from Swarm
featured: true
order: 4
date: 2026-03-01
draft: false
---

## Problem

A lab gives me somewhere to use systems long enough to find their awkward parts. As services accumulated, the work expanded beyond getting an application running: I needed to understand networking, storage, configuration and recovery together. The lab is still a hobby, but the operational questions are real within it.

## Give each layer a job

On December 3, 2026, the lab had 6 Proxmox nodes and 10 Talos Kubernetes nodes, including 3 control-plane nodes. They share Ceph storage. The Proxmox hosts had 72 physical cores, 144 threads and 672 GB of installed memory.

<!-- figure:closet -->

OpenTofu provisions virtual machines and LXC containers. Ansible configures hosts and services. Argo CD applies Kubernetes configuration from git. Keeping those jobs distinct helps me decide where a change belongs and where to look when the intended configuration and the running system disagree.

Cilium provides Kubernetes networking and BGP service advertisement, with Traefik for ingress. Technitium handles internal DNS and Cloudflare public DNS. Prometheus, Grafana and Alertmanager help me observe behavior; they don't remove the need to inspect the affected service.

## How the lab grew

Years and machine counts, from the first desktops to the December 2026 inventory:

<!-- figure:hardware-timeline -->

## Move a workload before retiring its old home

The Kubernetes migration ran beside a ten-node Swarm environment with five managers, five workers and around fifty services across eleven stacks. Those numbers describe that earlier migration, rather than the lab today.

The migration moved one stack at a time before shifting traffic and retiring the old managers. Running both environments made it possible to separate preparing a destination from deciding that a service was ready to leave its old one. Configuration being accepted was one step; using the service was another.

The GPU setup involved a different tradeoff. Four physical cards span Ada Lovelace, Ampere, Turing and Pascal. They use DEFAULT-mode time-slicing. MPS was rejected because its exclusive behavior blocked NVENC/NVDEC functions I needed for media work. A sharing mechanism that breaks another actual use isn't useful just because it looks attractive in isolation.

## Recovery needs more than a git revert

GitLab and dedicated databases sit outside Kubernetes, although they still share underlying compute and storage. That lets development and data tools start without requiring the application cluster to work. It doesn't make them independent of every failure underneath it.

Likewise, configuration in git is valuable, but it doesn't replace a data backup. Reverting a configuration doesn't prove that an application has been restored. I want those claims to remain separate when I judge a recovery path.

## Outcome

The lab supports an operating Kubernetes environment alongside virtualization, dedicated data services and development tools. It gives me a place to test architectural choices through actual use. The inventory is dated, and recovery boundaries remain part of the account: a large collection of running services isn't proof that every restoration path has been exercised.
