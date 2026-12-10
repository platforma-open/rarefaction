# @platforma-open/milaboratories.rarefaction.workflow

## 2.4.0

## 2.3.1

## 2.3.0

### Minor Changes

- a0a8e59: Update the SDK and accept a subset filter (e.g. a Repertoire Labeling label or Lead Selection picks) with the input dataset. The dataset list is built with buildDatasetOptions (requireEnrichments: false). The subset restricts the clonotypes before the curves are computed, so depths and unique counts describe the subset only. Curves of a subset run carry a trace rooted in the subset, and the default subtitle names it. Unfiltered runs are unchanged.

## 2.0.4

### Patch Changes

- c5e69ac: Release software
- Updated dependencies [c5e69ac]
  - @platforma-open/milaboratories.rarefaction.software@2.0.3

## 2.0.3

### Patch Changes

- 19a3a74: SDK Update

## 2.0.2

### Patch Changes

- d1a5f92: Migrate onto the block-tools structurer (tool-managed layout: oxlint/oxfmt,
  ts-builder, regenerated configs) and bump the SDK to latest (model/ui-vue
  1.79.15, workflow-tengo 6.6.3, tengo-builder 4.0.9, block-tools 2.11.1). No block
  behavior change — the model was already on BlockModelV3.
- Updated dependencies [d1a5f92]
  - @platforma-open/milaboratories.rarefaction.software@2.0.2

## 2.0.1

### Patch Changes

- 60ead39: Remove telegram
- Updated dependencies [60ead39]
  - @platforma-open/milaboratories.rarefaction.software@2.0.1

## 2.0.0

### Major Changes

- 654a905: Support peptides

### Patch Changes

- Updated dependencies [654a905]
  - @platforma-open/milaboratories.rarefaction.software@2.0.0

## 1.1.9

### Patch Changes

- 0075c7e: Propagate user memory setting to TSV builder to prevent OOM on large datasets
- 1573d0e: Update SDK dependencies to latest versions

## 1.1.8

### Patch Changes

- 770f778: Show warning when selected dataset contains no clonotypes
- Updated dependencies [770f778]
  - @platforma-open/milaboratories.rarefaction.software@1.2.6

## 1.1.7

### Patch Changes

- ab9a4ca: Optimized rarefaction computation performance and added periodic execution logs that propagate to the UI GraphMaker component.
- Updated dependencies [ab9a4ca]
  - @platforma-open/milaboratories.rarefaction.software@1.2.5

## 1.1.6

### Patch Changes

- 778acaf: Fix initial block state, remove workflow exports, improve block subtitle generation

## 1.1.5

### Patch Changes

- 8e56508: Show running state for tables and graphs
- Updated dependencies [8e56508]
  - @platforma-open/milaboratories.rarefaction.software@1.2.4

## 1.1.4

### Patch Changes

- 602e87e: Fix deduplication

## 1.1.3

### Patch Changes

- f1cf90d: Support parquet format (update SDK)
- Updated dependencies [f1cf90d]
  - @platforma-open/milaboratories.rarefaction.software@1.2.3

## 1.1.2

### Patch Changes

- a262b52: technical release
- 391913b: technical release
- 811e16f: technical release
- eb49134: technical release
- Updated dependencies [a262b52]
- Updated dependencies [391913b]
- Updated dependencies [811e16f]
- Updated dependencies [eb49134]
  - @platforma-open/milaboratories.rarefaction.software@1.2.2

## 1.1.1

### Patch Changes

- Updated dependencies [8c2a02a]
  - @platforma-open/milaboratories.rarefaction.software@1.2.1

## 1.1.0

### Minor Changes

- 56727cb: Added extrapolation viz

### Patch Changes

- Updated dependencies [56727cb]
  - @platforma-open/milaboratories.rarefaction.software@1.2.0

## 1.0.2

### Patch Changes

- Updated dependencies [ee66f9a]
  - @platforma-open/milaboratories.rarefaction.software@1.1.0

## 1.0.1

### Patch Changes

- 211c5f4: Release
- Updated dependencies [211c5f4]
  - @platforma-open/milaboratories.rarefaction.software@1.0.1
