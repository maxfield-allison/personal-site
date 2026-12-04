---
title: OPNsense FRR
summary: Exposed FRR's BGP maximum-paths setting in OPNsense so an anycast DNS setup could use equal-cost multipath routing, following the plugin's existing configuration structure.
lead: I wanted my anycast DNS setup to use more than one equally good route. FRR already supported it. I wrote a patch to expose the BGP maximum-paths setting in OPNsense.
description: Maxfield Allison's manual OPNsense contribution exposed FRR BGP maximum-paths, preserved defaults and shipped after testing, documentation and review.
eyebrow: Upstream contribution · Routing configuration
kind: Upstream contribution
role: I wrote and tested this change manually, supplied documentation and worked through upstream review. It is separate from my later agent-implemented software.
studyRole: I wrote this change manually and tested it on my secondary firewall before submitting the upstream pull request. I supplied documentation and applied four review suggestions. This contribution has direct hands-on implementation evidence.
stack:
- OPNsense
- FRR
- EBGP
- IBGP
- Model/form/template configuration
links:
- label: The pull request
  url: https://github.com/opnsense/plugins/pull/5340
signal: done
state: Merged · Shipped in plugin 1.52
studyState: Merged March 27, 2026 · Shipped in FRR plugin 1.52
glance:
  kind: timeline
  caption: An existing request closed through inactivity; a manually implemented and tested patch then went through documentation, review, merge and release.
  tracks:
  - steps:
    - when: August 2025
      title: Issue opened
      lines:
      - A bot marks it low priority within twenty minutes
    - when: February 2026
      title: Bot closes it
      lines:
      - 180 days without activity
    - when: Eight days later
      title: I said I'd do it
      lines:
      - Five people were still waiting
    - when: 27 March 2026
      title: Merged
      lines:
      - Shipped in plugin version 1.52
      key: true
  facts:
  - value: '35'
    label: lines changed
  - value: '5'
    label: files
  - value: '2'
    label: new fields, EBGP and IBGP
featured: true
order: 5
date: 2026-03-27
draft: false
---

## Problem

My anycast DNS setup needed equal-cost multipath routing. FRR supported BGP maximum-paths, but OPNsense didn't provide the setting in its interface. A request already existed: it had been opened in August 2025, then closed automatically in February 2026 after 180 inactive days.

I offered to work on it eight days after that closure. The need was narrow enough to describe precisely. I wasn't adding multipath routing to FRR; I was exposing an existing capability through the way OPNsense manages configuration.

## Follow the project that's already there

The change added advanced EBGP and IBGP fields. Both accept values from 1 to 128, and leaving a field empty preserves FRR's default. That empty behavior matters because adding a new field shouldn't silently choose a value for existing users.

I followed the plugin's existing model, form and template structure. The implementation touched 35 lines across five files. It was a small patch, but it crossed the places needed to move a setting from the interface into the generated configuration.

I tested on my secondary firewall before opening the pull request. That gave me a system on which to check the change without treating a plausible code edit as sufficient evidence of routing behavior.

## Finish the upstream work

Review included a request for documentation. I supplied it and applied four suggestions. Working within another project's conventions included that review work; the initial patch wasn't the whole contribution.

The change merged on March 27, 2026 and shipped in FRR plugin 1.52. Two users subsequently reported ECMP working. Their reports support that particular outcome, rather than a claim about every possible routing topology.

I had made a separate OPNsense core contribution in 2020, adding maximum packet length to traffic-shaper rules. These are two contributions six years apart. They also have a different implementation history from the independent applications where agents write much of the code under my direction.

## Outcome

OPNsense users gained advanced EBGP and IBGP maximum-paths fields while retaining FRR defaults when left empty. The patch shipped upstream after documentation and review, and two users reported working ECMP. My contribution was the interface-to-configuration change and its testing, within FRR's existing routing capability.
