import { API_BASE_URL } from "@/helpers/config/constants";
import { ApiError } from "@/helpers/api/errorHelpers";
import type { DemoRequestPayload, DemoRequestResponse } from "@/models/DemoRequest";
import type { DemoRequestFormValues } from "@/schemas/demoRequest";

export const DEMO_REQUESTS_PATH = "/demo-requests";

export function toDemoRequestPayload(values: DemoRequestFormValues): DemoRequestPayload {
  return {
    fullName: values.fullName.trim(),
    workEmail: values.workEmail.trim(),
    phoneNumber: values.phoneNumber.trim(),
    companyName: values.companyName.trim(),
    teamComposition: values.teamComposition,
    companyHeadcount: values.companyHeadcount,
    startTimeline: values.startTimeline,
    featuresOfInterest: values.featuresOfInterest,
  };
}

async function parseJson(response: Response): Promise<unknown> {
  try {
    return await response.json();
  } catch {
    return undefined;
  }
}

/**
 * `POST {NEXT_PUBLIC_API_URL}/demo-requests` — public, no auth.
 * Client-side fetch on purpose: the static `build:sites` export has no server
 * to run route handlers or server actions.
 */
export async function submitDemoRequest(
  values: DemoRequestFormValues,
): Promise<DemoRequestResponse> {
  if (!API_BASE_URL) {
    throw new Error("Demo requests are not configured. Set NEXT_PUBLIC_API_URL.");
  }

  const response = await fetch(`${API_BASE_URL}${DEMO_REQUESTS_PATH}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(toDemoRequestPayload(values)),
  });

  const data = await parseJson(response);
  if (!response.ok) throw new ApiError(response.status, data);
  return (data ?? {}) as DemoRequestResponse;
}
