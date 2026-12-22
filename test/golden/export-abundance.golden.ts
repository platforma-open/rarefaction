// After building workflow, with PL_ADDRESS set to a local Platforma backend:
// pnpm --dir test exec vitest run --config golden/vitest.config.mts
// The same headers and rows were verified against both export builders in 6580bee.
import { ML, awaitStableState, tplTest } from "@platforma-sdk/test";
import { deepStrictEqual, strictEqual } from "node:assert";

const sample = { name: "pl7.app/sampleId", type: "String" };
const key = { name: "pl7.app/vdj/clonotypeKey", type: "String" };
const specs = {
  abundance: {
    kind: "PColumn",
    name: "pl7.app/vdj/readCount",
    valueType: "Int",
    axesSpec: [sample, key],
  },
  subset: {
    kind: "PColumn",
    name: "pl7.app/tag",
    valueType: "Int",
    axesSpec: [key],
    annotations: { "pl7.app/isSubset": "true" },
  },
};

// Compare the actual TSV before random subsampling. A shared key must survive in both samples.
tplTest(
  "abundance export with and without a subset",
  { timeout: 360000 },
  async ({ helper, driverKit }) => {
    const result = await helper.renderTemplate(
      false,
      { type: "from-file", path: "../workflow/dist/tengo/tpl/test.export-abundance.test.plj.gz" },
      ["plain", "filtered", "plainStats", "filteredStats", "empty", "emptyStats", "noData"],
      (tx) => {
        const column = (keyLength: number, data: Record<string, number>) => {
          const ref = tx.createStruct(
            { name: "PColumnData/Json", version: "1" },
            JSON.stringify({ keyLength, data }),
          );
          tx.lockInputs(ref);
          return ref;
        };
        return {
          specs: tx.createValue(ML.Pl.JsonObject, JSON.stringify(specs)),
          abundance: column(2, {
            '["s1","k1"]': 10,
            '["s1","k2"]': 5,
            '["s2","k2"]': 3,
            '["s2","k3"]': 7,
            '["s3","k1"]': 2,
          }),
          unmatched: column(1, { '["missing"]': 1 }),
          subset: column(1, { '["k2"]': 1, '["k3"]': 1, '["k4"]': 1 }),
        };
      },
    );

    const readJson = (key: "plainStats" | "filteredStats" | "emptyStats" | "noData") =>
      awaitStableState(
        result.computeOutput(key, (a) => a?.getDataAsJson()),
        300000,
      );
    deepStrictEqual(await readJson("plainStats"), { samples: 3 });
    deepStrictEqual(await readJson("filteredStats"), { samples: 2 });

    deepStrictEqual(await readJson("emptyStats"), { samples: 0 });
    strictEqual(await readJson("noData"), true);

    const checkRows = async (output: "plain" | "filtered" | "empty", expected: string[]) => {
      const handle = await awaitStableState(
        result.computeOutput(output, (acc, ctx) =>
          acc ? driverKit.blobDriver.getOnDemandBlob(acc.persist(), ctx).handle : undefined,
        ),
        300000,
      );
      const [header, ...data] = (await driverKit.blobDriver.getContent(handle!))
        .toString()
        .trimEnd()
        .split("\n");
      strictEqual(header, "pl7_app_sampleId\tsequenceKey\tabundance");
      deepStrictEqual(data.sort(), expected);
    };

    await checkRows("empty", []);
    await checkRows("plain", ["s1\tk1\t10", "s1\tk2\t5", "s2\tk2\t3", "s2\tk3\t7", "s3\tk1\t2"]);
    await checkRows("filtered", ["s1\tk2\t5", "s2\tk2\t3", "s2\tk3\t7"]);
  },
);
