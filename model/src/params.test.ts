import type { BlockParams } from "@platforma-open/milaboratories.rarefaction.kind";
import { createPlDataTableStateV2, createPlRef } from "@platforma-sdk/model";
import { describe, expect, test } from "vitest";
import { applyParams, defaultData, templateParams } from "./params";
import type { BlockData } from "./types";

const upstream = "3f1c2b7a-0000-4000-8000-000000000001";

/** Every field the params describe, set away from its default. */
const filled: BlockData = {
  ...defaultData(),
  datasetRef: createPlRef(upstream, "clonotypes"),
  filterRef: createPlRef(upstream, "subset.expanded"),
  datasetLabel: "Bulk clonotypes / Expanded",
  numPoints: "50",
  numIterations: "250",
  extrapolation: false,
  mem: 16,
  cpu: 8,
  customBlockLabel: "Curves, expanded subset",
};

/** A block the user has looked at: table and graph view state the params never describe. */
const viewed: BlockData = {
  ...filled,
  tableState: {
    ...createPlDataTableStateV2(),
    stateCache: [
      {
        sourceId: "rarefaction-table",
        gridState: {},
        sorting: [],
        hiddenColIds: null,
        sheetsState: [],
        filtersState: null,
        defaultFiltersState: null,
        searchString: "sample",
      },
    ],
  },
  graphState: { title: "Saturation by sample", template: "curve", currentTab: null },
};

/** A block whose number fields are mid-edit: the UI stores what the text input holds. */
const halfTyped: BlockData = { ...viewed, numPoints: "", numIterations: "1e" };

const datas: Record<string, BlockData> = {
  defaults: defaultData(),
  filled,
  viewed,
  halfTyped,
  "read back from storage": JSON.parse(JSON.stringify(viewed)),
};

const paramSets: Record<string, BlockParams> = {
  empty: {},
  "of the defaults": templateParams(defaultData()),
  "of a filled block": templateParams(filled),
  "of a half-typed block": templateParams(halfTyped),
  partial: { datasetRef: createPlRef(upstream, "clonotypes"), numPoints: "10" },
};

describe("applyParams", () => {
  for (const [dataName, data] of Object.entries(datas)) {
    for (const [paramsName, params] of Object.entries(paramSets)) {
      test(`params ${paramsName} on ${dataName} export as they do on the defaults`, () => {
        expect(templateParams(applyParams(data, params))).toEqual(
          templateParams(applyParams(defaultData(), params)),
        );
      });
    }

    test(`gives ${dataName} back unchanged from its own params`, () => {
      expect(applyParams(data, templateParams(data))).toEqual(data);
    });
  }

  test("keeps the table and graph view state", () => {
    const applied = applyParams(viewed, templateParams(defaultData()));
    expect(applied.tableState).toEqual(viewed.tableState);
    expect(applied.graphState).toEqual(viewed.graphState);
  });

  test("resets a field absent from params to its default rather than keeping it", () => {
    const applied = applyParams(filled, { datasetRef: filled.datasetRef });
    expect(applied).toEqual({
      ...defaultData(),
      datasetRef: filled.datasetRef,
    });
  });
});
