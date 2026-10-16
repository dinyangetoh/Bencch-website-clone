import { describe, expect, it, vi } from "vitest";
import {
  submitDemoRequest,
  toDemoRequestPayload,
} from "@/helpers/demo-request/api/submitDemoRequest";
import { ApiError } from "@/helpers/api/errorHelpers";
import type { DemoRequestFormValues } from "@/schemas/demoRequest";

const values: DemoRequestFormValues = {
  fullName: "  Jane Doe ",
  workEmail: "jane.doe@acme.com",
  phoneNumber: "+1 (555) 000-0000",
  companyName: "Acme Corp",
  teamComposition: "Mix of Local & Global team",
  companyHeadcount: "11 - 50 employees",
  startTimeline: "Within 1 month",
  featuresOfInterest: ["GLOBAL_PAYROLL_MULTI_CURRENCY", "CONTRACTOR_MANAGEMENT"],
};

function jsonResponse(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

describe("toDemoRequestPayload", () => {
  it("maps form values to the API contract and trims text", () => {
    expect(toDemoRequestPayload(values)).toEqual({
      ...values,
      fullName: "Jane Doe",
    });
  });
});

describe("submitDemoRequest", () => {
  it("POSTs JSON to {API_BASE_URL}/demo-requests", async () => {
    const fetchMock = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(
        jsonResponse(201, { status: "success", data: { message: "Demo request received" } }),
      );

    const result = await submitDemoRequest(values);

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("http://localhost:9999/client/demo-requests");
    expect(init?.method).toBe("POST");
    expect(init?.headers).toMatchObject({ "Content-Type": "application/json" });
    expect(JSON.parse(String(init?.body))).toEqual(toDemoRequestPayload(values));
    expect(result.data?.message).toBe("Demo request received");
  });

  it("throws an ApiError carrying status and body on 400", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      jsonResponse(400, { status: "fail", message: "Invalid request", errors: ["workEmail must be an email"] }),
    );

    const error = await submitDemoRequest(values).catch((e: unknown) => e);

    expect(error).toBeInstanceOf(ApiError);
    expect((error as ApiError).status).toBe(400);
    expect((error as ApiError).message).toBe("Invalid request");
  });

  it("throws an ApiError when the error body is not JSON", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response("Bad Gateway", { status: 502 }));

    const error = await submitDemoRequest(values).catch((e: unknown) => e);

    expect(error).toBeInstanceOf(ApiError);
    expect((error as ApiError).status).toBe(502);
  });
});
