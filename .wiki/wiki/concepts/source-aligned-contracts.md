---
type: concept
title: Source-Aligned Contracts
tags:
  - api-design
  - contracts
  - consistency
  - external-providers
created: '2026-12-22T20:36:16.862Z'
sources:
  - sources/business-value-summary.md
---
# Source-Aligned Contracts

Public interfaces backed by external providers should **mirror the provider's observed vocabulary**, expose **direct provider-resolved URLs** whenever navigation is promised, and **omit client-irrelevant provenance**.

## Rationale
- Reduces invented abstractions that consumers must learn.
- Prevents every client from rebuilding provider routes.
- Builds trust because the contract matches what consumers can observe upstream.

## Related rule: corrections as contract rules
When a user corrects a single API or document example, generalise the underlying rule across the whole surface (sibling fields, sections). The value is contract-wide consistency, not a local patch.

## See also

- [business-value.md](../sources/business-value-summary.md)
- [Consumer-Driven Business Value](consumer-driven-business-value.md)
- [Task-Oriented Guides](task-oriented-guides.md)
