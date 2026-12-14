---
"@platforma-open/milaboratories.rarefaction": patch
"@platforma-open/milaboratories.rarefaction.model": patch
"@platforma-open/milaboratories.rarefaction.workflow": patch
"@platforma-open/milaboratories.rarefaction.kind": patch
---

The memory setting now starts empty, so each step requests memory to match its input: the rarefaction curve step scales with the input size and the data exports use the platform default. A value you enter still sets the memory of every step, and existing blocks keep the value they hold. A step that runs out of memory now retries up to twice, each time with double the memory.
