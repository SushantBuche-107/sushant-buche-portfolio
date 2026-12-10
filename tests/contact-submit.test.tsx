import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ContactForm } from "@/components/forms/ContactForm";

function fillFields() {
  for (const [name, value] of [
    [/^name/i, "Test Visitor"],
    [/^email/i, "test@example.com"],
    [/^subject/i, "Portfolio question"],
    [/^message/i, "This is a local test of the portfolio contact form."],
  ] as const)
    fireEvent.change(screen.getByRole("textbox", { name }), { target: { value } });
}

describe("Contact form endpoint journeys", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("blocks duplicate submissions and preserves the message after a network failure", async () => {
    let fail: (reason: Error) => void = () => undefined;
    const request = vi.fn(
      () =>
        new Promise<Response>((_, reject) => {
          fail = reject;
        }),
    );
    vi.stubGlobal("fetch", request);
    const { container } = render(
      <ContactForm
        mode="endpoint"
        endpoint="/api/contact"
        minSubmitMs={0}
        successMessage="Message sent."
      />,
    );
    fillFields();
    const form = container.querySelector("form")!;
    act(() => {
      fireEvent.submit(form);
      fireEvent.submit(form);
    });
    expect(request).toHaveBeenCalledTimes(1);
    await act(async () => fail(new TypeError("Failed to fetch")));
    await waitFor(() => expect(screen.getByText(/your message could not be sent/i)).toHaveFocus());
    expect(screen.getByRole("textbox", { name: /^message/i })).toHaveValue(
      "This is a local test of the portfolio contact form.",
    );
  });
});
