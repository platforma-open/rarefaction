import type { DatasetOption, InferOutputsType } from "@platforma-sdk/model";
import {
  BlockModelV3,
  buildDatasetOptions,
  createGlobalPObjectId,
  createPFrameForGraphs,
  createPlDataTableStateV2,
  createPlDataTableV2,
  DataModelBuilder,
  isPColumnSpec,
} from "@platforma-sdk/model";
import { kind } from "@platforma-open/milaboratories.rarefaction.kind";
import { getDefaultBlockLabel } from "./label";
import { applyParams, defaultData, defaultGraphState, templateParams } from "./params";
import type { BlockArgs, BlockData, LegacyBlockArgs, LegacyBlockUiState } from "./types";

export type * from "@milaboratories/helpers";

const blockDataModel = new DataModelBuilder({ kind })
  .from<BlockData>("V20260518")
  .upgradeLegacy<LegacyBlockArgs, LegacyBlockUiState>(({ args, uiState }) => ({
    customBlockLabel: args?.customBlockLabel ?? "",
    datasetRef: args?.datasetRef,
    // No V1 source for `datasetLabel`: V1 carried only the full
    // `defaultBlockLabel` string. Reseeded on the next dataset-picker gesture.
    datasetLabel: undefined,
    numPoints: args?.numPoints ?? "20",
    numIterations: args?.numIterations ?? "100",
    extrapolation: args?.extrapolation ?? true,
    mem: args?.mem ?? 8,
    cpu: args?.cpu ?? 4,
    tableState: uiState?.tableState ?? createPlDataTableStateV2(),
    graphState: uiState?.graphState ?? defaultGraphState(),
  }))
  // Only the defaults: the model declares `applyParams`, so data built from
  // params is `applyParams(defaults, params)`.
  .init(() => defaultData());

function isValidNum(num: string | undefined): boolean {
  if (num === undefined) return false;
  const v = Number(num);
  return Number.isInteger(v) && v > 0 && v < 10000;
}

function deriveSubtitle(data: BlockData): string {
  if (data.customBlockLabel) return data.customBlockLabel;
  return (
    getDefaultBlockLabel({
      datasetLabel: data.datasetLabel,
      numPoints: data.numPoints,
      extrapolation: data.extrapolation,
    }) || ""
  );
}

// Key axes of the datasets this block accepts: bulk and single-cell clonotypes, and variants.
const DATASET_KEY_AXES: ReadonlySet<string> = new Set([
  "pl7.app/vdj/clonotypeKey",
  "pl7.app/vdj/scClonotypeKey",
  "pl7.app/variantKey",
]);

export const platforma = BlockModelV3.create({ dataModel: blockDataModel, kind })

  .templateParams(templateParams)
  .applyParams(applyParams)

  .args<BlockArgs>((data) => {
    if (data.datasetRef === undefined) throw new Error("Dataset is required");
    if (!isValidNum(data.numPoints)) throw new Error("Number of points must be between 1 and 9999");
    if (!isValidNum(data.numIterations))
      throw new Error("Number of iterations must be between 1 and 9999");
    if (data.mem === undefined) throw new Error("Memory is required");
    if (data.cpu === undefined) throw new Error("CPU is required");

    return {
      datasetRef: data.datasetRef,
      ...(data.filterRef !== undefined && {
        inputFilter: createGlobalPObjectId(data.filterRef.blockId, data.filterRef.name),
      }),
      numPoints: data.numPoints.trim(),
      numIterations: data.numIterations.trim(),
      extrapolation: data.extrapolation,
      mem: data.mem,
      cpu: data.cpu,
    };
  })

  .outputWithStatus("graphPFrame", (ctx) => {
    const pCols = ctx.outputs?.resolve("rarefactionPFrame")?.getPColumns();
    if (pCols === undefined) return undefined;
    return createPFrameForGraphs(ctx, pCols);
  })

  .output("rarefactionPFrameCols", (ctx) =>
    ctx.outputs
      ?.resolve("rarefactionPFrame")
      ?.getPColumns()
      ?.map((p) => p.spec),
  )

  .outputWithStatus("table", (ctx) => {
    const cols = ctx.outputs?.resolve("rarefactionPFrame")?.getPColumns();
    if (cols === undefined) return undefined;
    return createPlDataTableV2(ctx, cols, ctx.data.tableState);
  })

  // Datasets, each with its subset columns (e.g. Repertoire Labeling labels) as filters.
  .output(
    "datasetOptions",
    (ctx): DatasetOption[] =>
      buildDatasetOptions(ctx, {
        primary: (spec) =>
          isPColumnSpec(spec) &&
          spec.annotations?.["pl7.app/isAnchor"] === "true" &&
          spec.axesSpec.length === 2 &&
          spec.axesSpec[0].name === "pl7.app/sampleId" &&
          DATASET_KEY_AXES.has(spec.axesSpec[1].name),
        // Only subsets keyed by the clonotype axis alone: curves count clonotypes.
        filter: (spec) =>
          isPColumnSpec(spec) &&
          spec.axesSpec.length === 1 &&
          DATASET_KEY_AXES.has(spec.axesSpec[0].name),
        requireEnrichments: false,
      }) ?? [],
  )

  .output("isRunning", (ctx) => ctx.outputs?.getIsReadyOrError() === false)

  .output("noData", (ctx) => ctx.outputs?.resolve("noData")?.getDataAsJson<boolean>())

  .output("rarefactionLogs", (ctx) => ctx.outputs?.resolve("rarefactionLogs")?.getLogHandle())

  .title(() => "Rarefaction")

  .subtitle((ctx) => deriveSubtitle(ctx.data))

  .sections((_ctx) => [
    { type: "link" as const, href: "/" as const, label: "Curves" },
    { type: "link" as const, href: "/table" as const, label: "Table" },
  ])

  .done();

export type Platforma = typeof platforma;
export type BlockOutputs = InferOutputsType<typeof platforma>;

export { getDefaultBlockLabel } from "./label";
export * from "./types";
