import assert from "node:assert/strict";
import test from "node:test";
import { extractProblemMessage } from "../src/app/core/interceptors/error.interceptor";

test("extractProblemMessage formats RFC 7807 field validation errors", () => {
  const msg = extractProblemMessage(400, {
    title: "Validation Error",
    detail: "Request validation failed.",
    errors: { name: "must not be blank" },
  });
  assert.equal(msg, "name: must not be blank");
});

test("extractProblemMessage falls back to detail, title, or HTTP status", () => {
  assert.equal(extractProblemMessage(400, { detail: "Invalid status" }), "Invalid status");
  assert.equal(extractProblemMessage(500, { title: "Internal Error" }), "Internal Error");
  assert.equal(extractProblemMessage(503, null), "HTTP 503 error");
});
