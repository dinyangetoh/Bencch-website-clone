import { describe, expect, it } from "vitest";
import {
  ApiError,
  DEFAULT_ERROR_MESSAGE,
  NETWORK_ERROR_MESSAGE,
  getErrorMessage,
  getErrorStatus,
  getValidationErrors,
} from "@/helpers/api/errorHelpers";

describe("getErrorMessage", () => {
  it("prefers the first validation error from a fail envelope", () => {
    const error = new ApiError(400, {
      status: "fail",
      message: "Invalid request",
      errors: ["workEmail must be an email"],
    });
    expect(getErrorMessage(error)).toBe("workEmail must be an email");
  });

  it("falls back to the envelope message when there are no validation errors", () => {
    const error = new ApiError(400, { status: "fail", message: "Invalid request", errors: null });
    expect(getErrorMessage(error)).toBe("Invalid request");
  });

  it("reads an envelope nested under data", () => {
    const error = new ApiError(400, {
      status: "success",
      data: { status: "fail", message: "Nested", errors: [] },
    });
    expect(getErrorMessage(error)).toBe("Nested");
  });

  it("hides server error details behind a generic message", () => {
    const error = new ApiError(500, { status: "error", message: "DB connection refused" });
    expect(getErrorMessage(error)).toBe(DEFAULT_ERROR_MESSAGE);
  });

  it("maps fetch TypeErrors (offline / CORS) to a network message", () => {
    expect(getErrorMessage(new TypeError("Failed to fetch"))).toBe(NETWORK_ERROR_MESSAGE);
  });

  it("uses a plain Error message, or the default for unknown values", () => {
    expect(getErrorMessage(new Error("Boom"))).toBe("Boom");
    expect(getErrorMessage("nope")).toBe(DEFAULT_ERROR_MESSAGE);
  });
});

describe("getErrorStatus / getValidationErrors", () => {
  it("returns status and errors only for ApiError", () => {
    const error = new ApiError(400, { status: "fail", message: "x", errors: ["a", "b"] });
    expect(getErrorStatus(error)).toBe(400);
    expect(getValidationErrors(error)).toEqual(["a", "b"]);
    expect(getErrorStatus(new Error("x"))).toBeUndefined();
    expect(getValidationErrors(new Error("x"))).toEqual([]);
  });
});
