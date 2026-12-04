import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import ToolPermissionPrompt from "./ToolPermissionPrompt";

describe("ToolPermissionPrompt", () => {
  it("names who asks and what runs, and asks for this time only", () => {
    const onAllow = vi.fn();
    const onDeny = vi.fn();
    render(
      <ToolPermissionPrompt
        assistantName="Neurosift AI"
        toolName="execute_python_code"
        isScript
        onAllow={onAllow}
        onDeny={onDeny}
      />,
    );
    expect(screen.getByText("Neurosift AI wants to run a script")).toBeTruthy();
    expect(screen.getByText("execute_python_code").tagName).toBe("CODE");
    expect(screen.getByText(/Allow it this time\?/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Allow" }));
    fireEvent.click(screen.getByRole("button", { name: "Deny" }));
    expect(onAllow).toHaveBeenCalledTimes(1);
    expect(onDeny).toHaveBeenCalledTimes(1);
  });

  it("names the tool in the title when it isn't a script", () => {
    render(
      <ToolPermissionPrompt
        assistantName="Neurosift AI"
        toolName="search_dandisets"
        isScript={false}
        onAllow={() => {}}
        onDeny={() => {}}
      />,
    );
    expect(
      screen.getByText("Neurosift AI wants to use search_dandisets"),
    ).toBeTruthy();
  });
});
