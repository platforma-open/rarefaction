---
"@platforma-open/milaboratories.rarefaction": patch
"@platforma-open/milaboratories.rarefaction.model": patch
"@platforma-open/milaboratories.rarefaction.ui": patch
"@platforma-open/milaboratories.rarefaction.workflow": patch
"@platforma-open/milaboratories.rarefaction.kind": patch
---

Leave the memory setting empty to size exports and the curve calculation automatically. A saved setting sets a minimum for both steps, rounded up to a whole GiB. Larger inputs can request more. On supported queues, the curve calculation can retry twice after an out-of-memory failure, doubling memory each time.
