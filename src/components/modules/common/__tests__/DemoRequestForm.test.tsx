import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { DemoRequestForm } from "@/components/modules/common/DemoRequestForm";
import { Toaster } from "@/components/ui/toaster";

function renderForm() {
  const user = userEvent.setup();
  render(
    <>
      <DemoRequestForm />
      <Toaster />
    </>,
  );
  return user;
}

async function chooseOption(user: ReturnType<typeof userEvent.setup>, label: RegExp, option: string) {
  const field = screen.getByText(label).closest("label");
  if (!field) throw new Error(`No field for ${label}`);
  await user.click(within(field).getByRole("combobox"));
  await user.click(await screen.findByRole("option", { name: option }));
}

async function fillValidForm(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByPlaceholderText("Your full name"), "Jane Doe");
  await user.type(screen.getByPlaceholderText("you@company.com"), "jane.doe@acme.com");
  await user.type(screen.getByPlaceholderText("+2349152460824"), "+1 (555) 000-0000");
  await user.type(screen.getByPlaceholderText("Acme Corp"), "Acme Corp");
  await chooseOption(user, /Team Composition/, "Mix of Local & Global team");
  await chooseOption(user, /Company Headcount/, "11–50");
  await chooseOption(user, /How soon are you looking to start/, "Within 1–3 months");
  await user.click(screen.getByText("Global Payroll & Multi-Currency"));
  await user.click(screen.getByText("Employer of Record (EOR)"));
}

describe("DemoRequestForm", () => {
  it("shows validation errors and does not call the API when empty", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch");
    const user = renderForm();

    await user.click(screen.getByTestId("demo-request-submit"));

    expect(await screen.findByText("Full name is required")).toBeInTheDocument();
    expect(screen.getByText("Work email is required")).toBeInTheDocument();
    expect(screen.getByText("Please select team composition")).toBeInTheDocument();
    expect(screen.getByText("Please select headcount")).toBeInTheDocument();
    expect(screen.getByText("Please select timeline")).toBeInTheDocument();
    expect(screen.getByText("Please select at least one feature")).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("rejects an invalid phone number", async () => {
    const user = renderForm();

    await user.type(screen.getByPlaceholderText("+2349152460824"), "call me");
    await user.click(screen.getByTestId("demo-request-submit"));

    expect(
      await screen.findByText("Use digits, spaces, dashes or parentheses only"),
    ).toBeInTheDocument();
  });

  it("submits the API payload, shows a success toast and resets", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify({ status: "success", data: { message: "ok" } }), {
        status: 201,
      }),
    );
    const user = renderForm();

    await fillValidForm(user);
    await user.click(screen.getByTestId("demo-request-submit"));

    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("http://localhost:9999/client/demo-requests");
    expect(JSON.parse(String(init?.body))).toEqual({
      fullName: "Jane Doe",
      workEmail: "jane.doe@acme.com",
      phoneNumber: "+1 (555) 000-0000",
      companyName: "Acme Corp",
      teamComposition: "Mix of Local & Global team",
      companyHeadcount: "11 - 50 employees",
      startTimeline: "Within 1 - 3 months",
      featuresOfInterest: ["GLOBAL_PAYROLL_MULTI_CURRENCY", "EMPLOYER_OF_RECORD"],
    });

    expect(await screen.findByText("Request received")).toBeInTheDocument();
    await waitFor(() =>
      expect(screen.getByPlaceholderText("Your full name")).toHaveValue(""),
    );
  });

  it("shows an error toast and keeps the values when the API fails", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(
        JSON.stringify({ status: "fail", message: "Invalid request", errors: ["workEmail must be an email"] }),
        { status: 400 },
      ),
    );
    const user = renderForm();

    await fillValidForm(user);
    await user.click(screen.getByTestId("demo-request-submit"));

    expect(await screen.findByText("Your request could not be sent")).toBeInTheDocument();
    expect(screen.getByText("workEmail must be an email")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Your full name")).toHaveValue("Jane Doe");
  });
});
