import { expect, it } from "vitest";
import * as a from "../src/repro-a.js";
import * as b from "../src/repro-b.js";

const cases = [
  ["A with space", a.transaction],
  ["A without space", a.transactionWithoutSpace],
  ["B single-line call", b.transaction],
  ["B split call", b.transactionSplitCall],
  ["B block body", b.transactionBlockBody],
] as const;

it.each(cases)("%s executes the nested apply callback", (_, transaction) => {
  let returnedFromApply = false;

  transaction((writer) => {
    writer.apply(1);
    returnedFromApply = true;
  });

  expect(returnedFromApply).toBe(true);
});
