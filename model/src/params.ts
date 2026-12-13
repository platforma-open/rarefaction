import type { BlockParams } from "@platforma-open/milaboratories.rarefaction.kind";
import { createPlDataTableStateV2 } from "@platforma-sdk/model";
import type { BlockData } from "./types";

/** The data of a block created without params. */
export function defaultData(): BlockData {
  return {
    ...fromParams({}),
    tableState: createPlDataTableStateV2(),
    graphState: defaultGraphState(),
  };
}

export function defaultGraphState(): BlockData["graphState"] {
  return {
    title: "Rarefaction Curves",
    template: "curve_dots",
    currentTab: "settings",
  };
}

/**
 * Projects data onto the kind's params, for template export: the same fields
 * `applyParams` writes, handed back exactly as they sit in live state.
 * `tableState` and `graphState` are view state and never cross the boundary.
 * `datasetRef` carries a block id, which the SDK rewrites on the way out and
 * resolves again on the way in.
 */
export function templateParams(data: BlockData): BlockParams {
  return {
    datasetRef: data.datasetRef,
    filterRef: data.filterRef,

    numPoints: data.numPoints,
    numIterations: data.numIterations,
    extrapolation: data.extrapolation,

    mem: data.mem,
    cpu: data.cpu,

    datasetLabel: data.datasetLabel,
    customBlockLabel: data.customBlockLabel,
  };
}

/**
 * Puts the kind's params onto live data, the inverse of `templateParams`.
 * Every field the params describe is written from them, and a field absent
 * from them takes its default rather than keeping the old value. The view
 * state (`tableState`, `graphState`) is kept from `data`.
 */
export function applyParams(data: BlockData, params: BlockParams): BlockData {
  return { ...data, ...fromParams(params) };
}

// ---------------------------------------------------------------------------
// Internals
// ---------------------------------------------------------------------------

/** The part of the data the params describe; everything else is view state. */
type ParamsFields = Omit<BlockData, "tableState" | "graphState">;

function fromParams(params: BlockParams): ParamsFields {
  return {
    datasetRef: params.datasetRef,
    filterRef: params.filterRef,

    numPoints: params.numPoints ?? "20",
    numIterations: params.numIterations ?? "100",
    extrapolation: params.extrapolation ?? true,

    // Unset: each step uses its own memory request.
    mem: params.mem,
    cpu: params.cpu ?? 4,

    datasetLabel: params.datasetLabel,
    customBlockLabel: params.customBlockLabel ?? "",
  };
}
