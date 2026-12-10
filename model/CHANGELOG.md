# @platforma-open/milaboratories.rarefaction.model

## 2.4.0

### Minor Changes

- 72d32c6: Update the SDK to 1.97. The model declares `applyParams`, so params can be written onto an existing block while its table and graph view state are kept.

## 2.3.1

## 2.3.0

### Minor Changes

- a0a8e59: Update the SDK and accept a subset filter (e.g. a Repertoire Labeling label or Lead Selection picks) with the input dataset. The dataset list is built with buildDatasetOptions (requireEnrichments: false). The subset restricts the clonotypes before the curves are computed, so depths and unique counts describe the subset only. Curves of a subset run carry a trace rooted in the subset, and the default subtitle names it. Unfiltered runs are unchanged.

### Patch Changes

- Updated dependencies [a0a8e59]
  - @platforma-open/milaboratories.rarefaction.kind@1.2.0

## 2.2.0

### Minor Changes

- d33fef1: Add the mandatory block kind and its init-params contract

  The block now declares a `kind/` package carrying its identity and its
  init-params contract — the fields a project template supplies to seed a new
  instance: `datasetRef`, `numPoints`, `numIterations`, `extrapolation`, `mem`,
  `cpu`, `datasetLabel` and `customBlockLabel`. The model consumes them in `init`
  and projects the same set back out via `templateParams`, so export and apply are
  inverses. Every field is optional and keeps a default, since a block may be
  created by hand rather than from a template.

  `tableState` and `graphState` stay out of the contract: they are view state, and
  a template that carried them would restore one user's scroll position onto
  another user's block.

  Also upgrades the SDK catalog to the current published versions.

### Patch Changes

- Updated dependencies [d33fef1]
  - @platforma-open/milaboratories.rarefaction.kind@1.1.0

## 2.1.2

### Patch Changes

- 19a3a74: SDK Update

## 2.1.1

### Patch Changes

- d1a5f92: Migrate onto the block-tools structurer (tool-managed layout: oxlint/oxfmt,
  ts-builder, regenerated configs) and bump the SDK to latest (model/ui-vue
  1.79.15, workflow-tengo 6.6.3, tengo-builder 4.0.9, block-tools 2.11.1). No block
  behavior change — the model was already on BlockModelV3.

## 2.1.0

### Minor Changes

- 85a7c32: Migrate block to BlockModelV3. Unified `BlockData` (UI-shaped persistence); `.args` lambda derives the workflow-visible shape and validates by throw. Persisted V1 state preserved via `DataModelBuilder.upgradeLegacy`. UI bindings move to `app.model.data`; `defineApp` → `defineAppV3`.

  `defaultBlockLabel` is no longer stored: the UI snapshots `datasetLabel` into `data` on the dataset-picker gesture, and `.subtitle` composes the label from data. Existing projects keep `customBlockLabel`; the dataset-name fragment of the default label is reseeded on the next interaction with the dataset dropdown. The unused `numRules` field (an array of validator functions that never serialized) is dropped from the model.

## 2.0.1

### Patch Changes

- 60ead39: Remove telegram

## 2.0.0

### Major Changes

- 654a905: Support peptides

## 1.3.4

### Patch Changes

- 64ccb8d: Fix build for new SDK: update ts-builder CLI usage, remove removed style imports
- 1573d0e: Update SDK dependencies to latest versions

## 1.3.3

### Patch Changes

- 770f778: Show warning when selected dataset contains no clonotypes

## 1.3.2

### Patch Changes

- ab9a4ca: Optimized rarefaction computation performance and added periodic execution logs that propagate to the UI GraphMaker component.

## 1.3.1

### Patch Changes

- 778acaf: Fix initial block state, remove workflow exports, improve block subtitle generation

## 1.3.0

### Minor Changes

- f1908f9: Support custom block title and running status

## 1.2.3

### Patch Changes

- 8e56508: Show running state for tables and graphs

## 1.2.2

### Patch Changes

- a262b52: technical release
- 391913b: technical release
- 811e16f: technical release
- eb49134: technical release

## 1.2.1

### Patch Changes

- 8c2a02a: Full SDK update

## 1.2.0

### Minor Changes

- 56727cb: Added extrapolation viz

## 1.1.0

### Minor Changes

- ee66f9a: Extrapolation

## 1.0.1

### Patch Changes

- 211c5f4: Release
