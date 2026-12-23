import { awaitStableState, tplTest } from "@platforma-sdk/test";
import { deepStrictEqual } from "node:assert";
import { resolve } from "node:path";

// Render the SDK plans without executing jobs. The static fallback is only 9 GiB.
tplTest.skipIf(!process.env.PL_ADDRESS)(
  "curve retries scale the file-sized memory request",
  async ({ helper }) => {
    const result = await helper.renderTemplate(
      false,
      {
        type: "from-file",
        path: resolve(
          import.meta.dirname,
          "../../workflow/dist/tengo/tpl/test.requests.test.plj.gz",
        ),
      },
      ["attempts"],
      () => ({}),
    );
    const attempts = await awaitStableState(
      result.computeOutput("attempts", (a) => a?.getDataAsJson()),
      30000,
    );
    deepStrictEqual(
      attempts,
      [18, 36, 72].map((gib) => gib * 2 ** 30),
    );
  },
);
