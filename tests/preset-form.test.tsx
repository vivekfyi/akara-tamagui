import { act, fireEvent, render, screen } from "@testing-library/react";
import { useState, type ComponentProps } from "react";
import { describe, expect, it, vi } from "vitest";
import {
  AkaraDesign,
  DesignButton,
  DesignInput,
  useAkaraDesign,
} from "../src/design";
import { TamaguiProvider, tamaguiConfig } from "../src/index";

const presets = ["signature", "minimal", "expressive", "enterprise", "material", "cupertino"] as const;
const modes = ["light", "dark", "contrast"] as const;
type Options = Omit<ComponentProps<typeof AkaraDesign>, "children">;

function ProjectForm({ save }: { save: (name: string) => void }) {
  const [name, setName] = useState("");
  const { preset, mode, tokens } = useAkaraDesign();
  return (
    <>
      <DesignInput aria-label="Project" value={name} onChangeText={setName} />
      <DesignButton onPress={() => save(name)}>Save</DesignButton>
      <output data-testid="design">{JSON.stringify({ preset, mode, tokens })}</output>
    </>
  );
}

function form(options: Options, save = vi.fn<(name: string) => void>()) {
  return (
    <TamaguiProvider config={tamaguiConfig} defaultTheme="light">
      <AkaraDesign {...options}>
        <ProjectForm save={save} />
      </AkaraDesign>
    </TamaguiProvider>
  );
}

function design() {
  return JSON.parse(screen.getByTestId("design").textContent ?? "") as ReturnType<typeof useAkaraDesign>;
}

describe("shared project form", () => {
  it.each(presets)("keeps the %s form interactive across modes", (preset) => {
    const save = vi.fn<(name: string) => void>();
    const view = (mode: (typeof modes)[number]) => form({ preset, mode, brand: "indigo" }, save);
    const { rerender } = render(view("light"));
    const input = screen.getByLabelText<HTMLInputElement>("Project");
    const button = screen.getByText("Save");
    act(() => input.focus());
    fireEvent.change(input, { target: { value: "Akara" } });
    input.setSelectionRange(1, 3);

    for (const mode of modes) {
      rerender(view(mode));
      expect(design()).toMatchObject({ preset, mode });
      expect(screen.getByLabelText("Project")).toBe(input);
      expect(screen.getByText("Save")).toBe(button);
      expect(document.activeElement).toBe(input);
      expect(input.value).toBe("Akara");
      expect([input.selectionStart, input.selectionEnd]).toEqual([1, 3]);
      fireEvent.click(button);
      expect(save).toHaveBeenLastCalledWith("Akara");
    }
    expect(save).toHaveBeenCalledTimes(modes.length);
  });

  it("changes design language and palette without replacing a draft", () => {
    const { rerender } = render(form({ preset: "material", mode: "light", brand: "amber" }));
    const input = screen.getByLabelText<HTMLInputElement>("Project");
    const primary = design().tokens.colors.primary;
    act(() => input.focus());
    fireEvent.change(input, { target: { value: "Work in progress" } });

    rerender(form({ preset: "cupertino", mode: "light", brand: "rose" }));
    expect(design().preset).toBe("cupertino");
    expect(design().tokens.colors.primary).not.toBe(primary);
    expect(screen.getByLabelText("Project")).toBe(input);
    expect(document.activeElement).toBe(input);
    expect(input.value).toBe("Work in progress");
  });

  it.each(["material", "cupertino"] as const)("customizes %s independently of the OS", (preset) => {
    const overrides = {
      colors: {
        primary: "#164E63",
        primaryForeground: "#FFFFFF",
        primaryHover: "#155E75",
        primaryPress: "#083344",
      },
      typography: { body: "Verdana" },
      radius: { control: 13 },
      motion: { pressMs: 125, pressScale: 0.95, pulseMs: 600 },
    };
    const options = { preset, mode: "light", brand: "emerald", overrides } as const;
    const { rerender } = render(form({ ...options, reduceMotion: false }));
    expect(design().tokens).toMatchObject(overrides);
    rerender(form({ ...options, reduceMotion: true }));
    expect(design().tokens).toMatchObject({
      ...overrides,
      motion: { pressMs: 0, pressScale: 1, pulseMs: 0 },
    });
    rerender(form({ ...options, reduceMotion: false }));
    expect(design().tokens.motion).toEqual(overrides.motion);
  });
});

it("composes nested defaults, variants, slots and explicit props while honoring reduced motion", () => {
  function Fields() {
    const { tokens } = useAkaraDesign();
    return (
      <>
        <output>{JSON.stringify(tokens.motion)}</output>
        <DesignInput aria-label="Name" designVariant="compact" />
        <DesignButton designVariant="compact">Apply</DesignButton>
        <DesignButton designVariant="compact" borderRadius={19}>Reset</DesignButton>
      </>
    );
  }

  render(
    <TamaguiProvider config={tamaguiConfig} defaultTheme="light">
      <AkaraDesign
        preset="material"
        reduceMotion
        overrides={{ radius: { control: 7 }, typography: { body: "Verdana" } }}
        components={{ Button: { slots: { root: { borderRadius: 10 } } } }}
      >
        <DesignButton>Outside</DesignButton>
        <AkaraDesign
          reduceMotion={false}
          overrides={{ radius: { control: 9 }, motion: { pressScale: 0.8, pressMs: 500 } }}
          components={{
            Button: {
              defaults: { height: 55, borderRadius: 11 },
              variants: { compact: { height: 40, borderRadius: 12, color: "#eeeeee" } },
              slots: { root: { borderRadius: 13 }, text: { color: "#ffffff" } },
            },
            Input: { variants: { compact: { height: 42 } } },
          }}
        >
          <Fields />
        </AkaraDesign>
      </AkaraDesign>
    </TamaguiProvider>,
  );

  expect(JSON.parse(screen.getByRole("status").textContent ?? "")).toEqual({
    pressMs: 0, pressScale: 1, pulseMs: 0,
  });
  const input = getComputedStyle(screen.getByLabelText("Name"));
  expect(input.height).toBe("42px");
  expect(input.borderRadius).toBe("9px");
  expect(input.fontFamily).toBe("Verdana");
  const button = (name: string) => getComputedStyle(screen.getByRole("button", { name }));
  expect(button("Outside").borderRadius).toBe("10px");
  expect(button("Apply").height).toBe("40px");
  expect(button("Apply").borderRadius).toBe("13px");
  expect(getComputedStyle(screen.getByText("Apply")).color).toBe("rgb(255, 255, 255)");
  expect(button("Reset").borderRadius).toBe("19px");
});
