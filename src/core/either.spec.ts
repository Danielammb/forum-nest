import { expect, test } from "vitest";
import { left, right, type Either } from "./either.js";

function doSomething(shouldSuccess: boolean): Either<string, string> {
  if (shouldSuccess) {
    return right("success");
  } else {
    return left("error");
  }
}

test("success result", () => {
  const success = right("success");
  expect(success.value).toEqual("success");
});

test("error result", () => {
  const error = left("error");
  expect(error.value).toEqual("error");
});

test("success result with doSomething", () => {
  const success = doSomething(true);
  expect(success.value).toEqual("success");
  expect(success.isRight()).toBe(true);
});

test("error result", () => {
  const error = doSomething(false);
  expect(error.value).toEqual("error");
  expect(error.isLeft()).toBe(true);
});
