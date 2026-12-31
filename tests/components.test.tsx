import { getTokenForKey } from "@tamagui/core";
import { act, fireEvent, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import {
  Accordion,
  Alert,
  AlertDialog,
  Avatar,
  AvatarGroup,
  Badge,
  Button,
  CardSurface,
  Checkbox,
  Chip,
  ContextMenu,
  Dialog,
  EmptyState,
  Field,
  Input,
  Label,
  ListItem,
  ListSection,
  OTPInput,
  PasswordInput,
  Progress,
  RadioGroup,
  RadioItem,
  SearchInput,
  Select,
  Separator,
  Sheet,
  Skeleton,
  Spinner,
  StatCard,
  Switch,
  Tabs,
  TamaguiProvider,
  Text,
  TextArea,
  Theme,
  Toast,
  ToastProvider,
  XStack,
  YStack,
  brandPresets,
  createAkaraConfig,
  tamaguiConfig,
  useTheme,
  useToast,
} from "../src/index";

function renderWithTheme(
  ui: ReactNode,
  colorScheme: "light" | "dark" = "light",
) {
  return render(
    <TamaguiProvider config={tamaguiConfig} defaultTheme={colorScheme}>
      <Theme name={colorScheme}>{ui}</Theme>
    </TamaguiProvider>,
  );
}

function ToastTrigger() {
  const toast = useToast();
  return (
    <Button
      onPress={() =>
        toast.show({
          tone: "success",
          title: "Saved",
          description: "Changes synced.",
          duration: 3000,
        })
      }
    >
      Show toast
    </Button>
  );
}

describe("Akara components", () => {
  it.each(["light", "dark"] as const)(
    "renders all core components in %s theme without throwing",
    (scheme) => {
      renderWithTheme(
        <YStack gap="$4">
          <XStack gap="$2" alignItems="center">
            <Avatar name="Alex Morgan" />
            <Badge tone="success">Active</Badge>
            <Separator orientation="vertical" />
            <Text variant="title">Dashboard</Text>
          </XStack>

          <CardSurface variant="elevated" paddingPreset="md">
            <Text variant="heading">Overview</Text>
            <Text variant="body">Ready to ship.</Text>
            <Text variant="label">Label text</Text>
            <Text variant="caption">Caption text</Text>
            <Text variant="muted">Muted text</Text>
            <Text variant="code">npm run build</Text>
            <Progress value={68} aria-label="Setup progress" />
            <Chip selected>Filter</Chip>
            <Separator />
            <Button tone="primary">Primary</Button>
            <Button tone="destructive">Delete</Button>
          </CardSurface>

          <Field label="Email" htmlFor="email" required hint="Work email">
            <Input id="email" placeholder="you@example.com" />
          </Field>

          <Field label="Notes" htmlFor="notes" error="Required field">
            <TextArea id="notes" invalid placeholder="Add context" />
          </Field>

          <OTPInput length={4} defaultValue="12" aria-label="PIN" />

          <Select
            aria-label="Theme choice"
            options={[
              { label: "Light", value: "light" },
              { label: "Dark", value: "dark" },
            ]}
            defaultValue="light"
          />

          <Alert tone="info" title="Heads up" description="Syncing tokens." />
          <Alert tone="danger" title="Error" description="Action required." />
          <Toast tone="success" title="Inline toast" />

          <ListItem title="Notifications" subtitle="Push & email" />
          <Skeleton variant="text" />
          <EmptyState title="No items yet" description="Create your first item." />
        </YStack>,
        scheme,
      );

      expect(screen.getByText("Dashboard")).toBeTruthy();
      expect(screen.getByText("AM")).toBeTruthy();
      expect(screen.getByText("Active")).toBeTruthy();
      expect(screen.getByText("Required field").getAttribute("role")).toBe(
        "alert",
      );
      expect(screen.getByText("Heads up")).toBeTruthy();
      expect(screen.getByText("Notifications")).toBeTruthy();
      expect(screen.getByText("No items yet")).toBeTruthy();
    },
  );

  it("renders Label as a semantic HTML label associated with htmlFor", () => {
    renderWithTheme(
      <>
        <Label htmlFor="username">Username</Label>
        <Input id="username" />
      </>,
    );
    const label = screen.getByText("Username");
    expect(label.tagName.toLowerCase()).toBe("label");
    expect(label.getAttribute("for")).toBe("username");
  });

  it("derives Avatar initials and supports custom media slot", () => {
    const { rerender } = renderWithTheme(<Avatar name="Jane Doe" />);
    expect(screen.getByText("JD")).toBeTruthy();

    rerender(
      <TamaguiProvider config={tamaguiConfig} defaultTheme="light">
        <Theme name="light">
          <Avatar name="Solo" />
        </Theme>
      </TamaguiProvider>,
    );
    expect(screen.getByText("SO")).toBeTruthy();

    rerender(
      <TamaguiProvider config={tamaguiConfig} defaultTheme="light">
        <Theme name="light">
          <Avatar
            name="Alex"
            media={<span data-testid="custom-avatar">IMG</span>}
          />
        </Theme>
      </TamaguiProvider>,
    );
    expect(screen.getByTestId("custom-avatar")).toBeTruthy();
  });

  it("assigns accessible roles on Alert tones", () => {
    renderWithTheme(
      <>
        <Alert tone="info" title="Info notice" />
        <Alert tone="danger" title="Danger notice" />
      </>,
    );
    expect(screen.getByRole("status").textContent).toContain("Info notice");
    expect(screen.getByRole("alert").textContent).toContain("Danger notice");
  });

  it("handles Button clicks and disabled state", () => {
    const onPress = vi.fn();
    renderWithTheme(
      <>
        <Button onPress={onPress}>Submit</Button>
        <Button disabled onPress={onPress}>
          Disabled
        </Button>
      </>,
    );

    fireEvent.click(screen.getByText("Submit"));
    fireEvent.click(screen.getByText("Disabled"));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it("handles ListItem interactive press and disabled state", () => {
    const onPress = vi.fn();
    renderWithTheme(
      <>
        <ListItem title="Profile" onPress={onPress} />
        <ListItem title="Locked" disabled onPress={onPress} />
      </>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Profile" }));
    fireEvent.click(screen.getByRole("button", { name: "Locked" }));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it("toggles Switch via click and keyboard and respects disabled", () => {
    const onChange = vi.fn();
    renderWithTheme(
      <>
        <Switch
          defaultChecked={false}
          onCheckedChange={onChange}
          aria-label="Dark mode"
        />
        <Switch
          disabled
          defaultChecked={false}
          onCheckedChange={onChange}
          aria-label="Locked toggle"
        />
      </>,
    );

    const toggle = screen.getByRole("switch", { name: "Dark mode" });
    expect(toggle.getAttribute("aria-checked")).toBe("false");

    fireEvent.click(toggle);
    expect(toggle.getAttribute("aria-checked")).toBe("true");
    expect(onChange).toHaveBeenLastCalledWith(true);

    fireEvent.keyDown(toggle, { key: " " });
    expect(toggle.getAttribute("aria-checked")).toBe("false");
    expect(onChange).toHaveBeenLastCalledWith(false);

    const locked = screen.getByRole("switch", { name: "Locked toggle" });
    fireEvent.click(locked);
    fireEvent.keyDown(locked, { key: "Enter" });
    expect(locked.getAttribute("aria-checked")).toBe("false");
    expect(onChange).toHaveBeenCalledTimes(2);
  });

  it("toggles Checkbox including indeterminate and keyboard handling", () => {
    const onChange = vi.fn();
    const { rerender } = renderWithTheme(
      <Checkbox
        indeterminate
        onCheckedChange={onChange}
        aria-label="Select all"
      />,
    );

    const box = screen.getByRole("checkbox", { name: "Select all" });
    expect(box.getAttribute("aria-checked")).toBe("mixed");

    fireEvent.click(box);
    expect(onChange).toHaveBeenLastCalledWith(true);

    rerender(
      <TamaguiProvider config={tamaguiConfig} defaultTheme="light">
        <Theme name="light">
          <Checkbox
            key="terms"
            defaultChecked={false}
            aria-label="Accept terms"
          />
        </Theme>
      </TamaguiProvider>,
    );
    const terms = screen.getByRole("checkbox", { name: "Accept terms" });
    expect(terms.getAttribute("aria-checked")).toBe("false");
    fireEvent.keyDown(terms, { key: "Enter" });
    expect(terms.getAttribute("aria-checked")).toBe("true");
  });

  it("switches Tabs panels in segmented and underline variants", () => {
    renderWithTheme(
      <>
        <Tabs defaultValue="first" variant="segmented">
          <Tabs.List>
            <Tabs.Tab value="first">First</Tabs.Tab>
            <Tabs.Tab value="second">Second</Tabs.Tab>
          </Tabs.List>
          <Tabs.Content value="first">Panel One</Tabs.Content>
          <Tabs.Content value="second">Panel Two</Tabs.Content>
        </Tabs>
        <Tabs defaultValue="overview" variant="underline">
          <Tabs.List>
            <Tabs.Tab value="overview">Overview</Tabs.Tab>
            <Tabs.Tab value="billing">Billing</Tabs.Tab>
          </Tabs.List>
          <Tabs.Content value="overview">Overview Panel</Tabs.Content>
          <Tabs.Content value="billing">Billing Panel</Tabs.Content>
        </Tabs>
      </>,
    );

    expect(screen.getByText("Panel One")).toBeTruthy();
    expect(screen.queryByText("Panel Two")).toBeNull();

    fireEvent.click(screen.getByRole("tab", { name: "Second" }));
    expect(screen.queryByText("Panel One")).toBeNull();
    expect(screen.getByText("Panel Two")).toBeTruthy();
    expect(
      screen.getByRole("tab", { name: "Second" }).getAttribute("aria-selected"),
    ).toBe("true");

    fireEvent.keyDown(screen.getByRole("tab", { name: "Billing" }), {
      key: "Enter",
    });
    expect(screen.getByText("Billing Panel")).toBeTruthy();
  });

  it("opens and dismisses Dialog via Escape key and backdrop click", () => {
    const onOpenChange = vi.fn();
    renderWithTheme(
      <Dialog
        open
        onOpenChange={onOpenChange}
        title="Confirm action"
        description="This cannot be undone."
      />,
    );

    const dialog = screen.getByRole("dialog");
    expect(dialog).toBeTruthy();
    expect(screen.getByText("Confirm action")).toBeTruthy();

    fireEvent.click(dialog);
    expect(onOpenChange).not.toHaveBeenCalled();

    fireEvent.click(dialog.parentElement!);
    expect(onOpenChange).toHaveBeenCalledWith(false);

    fireEvent.keyDown(window, { key: "Escape" });
    expect(onOpenChange).toHaveBeenCalledTimes(2);
  });

  it("opens and dismisses Sheet via Escape key", () => {
    const onOpenChange = vi.fn();
    renderWithTheme(
      <Sheet open onOpenChange={onOpenChange} title="Quick actions">
        <Text>Sheet content</Text>
      </Sheet>,
    );

    expect(screen.getByRole("dialog")).toBeTruthy();
    expect(screen.getByText("Sheet content")).toBeTruthy();

    fireEvent.keyDown(window, { key: "Escape" });
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("hides Dialog and Sheet when open is false", () => {
    renderWithTheme(
      <>
        <Dialog open={false} title="Hidden dialog" />
        <Sheet open={false} title="Hidden sheet" />
      </>,
    );
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("clamps Progress values and exposes progressbar ARIA attributes", () => {
    renderWithTheme(
      <Progress value={140} max={100} aria-label="Upload progress" />,
    );
    const bar = screen.getByRole("progressbar", { name: "Upload progress" });
    expect(bar.getAttribute("aria-valuemin")).toBe("0");
    expect(bar.getAttribute("aria-valuemax")).toBe("100");
    expect(bar.getAttribute("aria-valuenow")).toBe("100");
  });

  it("toggles Chip selection and fires onRemove without toggling", () => {
    const onSelectedChange = vi.fn();
    const onRemove = vi.fn();
    renderWithTheme(
      <Chip
        selected={false}
        onSelectedChange={onSelectedChange}
        onRemove={onRemove}
        removeLabel="Remove tag"
      >
        Expo
      </Chip>,
    );

    const chip = screen.getByRole("button", { name: /Expo/ });
    expect(chip.getAttribute("aria-pressed")).toBe("false");
    fireEvent.click(chip);
    expect(onSelectedChange).toHaveBeenCalledWith(true);

    fireEvent.click(screen.getByRole("button", { name: "Remove tag" }));
    expect(onRemove).toHaveBeenCalledTimes(1);
    expect(onSelectedChange).toHaveBeenCalledTimes(1);
  });

  it("renders AlertDialog with alertdialog role and confirm/cancel actions", () => {
    const onConfirm = vi.fn();
    const onCancel = vi.fn();
    const onOpenChange = vi.fn();
    renderWithTheme(
      <AlertDialog
        open
        tone="destructive"
        title="Delete workspace"
        description="This action cannot be undone."
        confirmLabel="Delete"
        cancelLabel="Keep"
        onConfirm={onConfirm}
        onCancel={onCancel}
        onOpenChange={onOpenChange}
      />,
    );

    expect(screen.getByRole("alertdialog")).toBeTruthy();
    fireEvent.click(screen.getByText("Delete"));
    expect(onConfirm).toHaveBeenCalledTimes(1);
    expect(onOpenChange).toHaveBeenCalledWith(false);

    fireEvent.click(screen.getByText("Keep"));
    expect(onCancel).toHaveBeenCalledTimes(1);
  });

  it("sanitizes OTPInput to digits and fires onComplete", () => {
    const onValueChange = vi.fn();
    const onComplete = vi.fn();
    renderWithTheme(
      <OTPInput
        length={4}
        onValueChange={onValueChange}
        onComplete={onComplete}
        aria-label="Verification code"
      />,
    );

    const input = screen.getByLabelText("Verification code");
    fireEvent.change(input, { target: { value: "12ab345" } });
    expect(onValueChange).toHaveBeenLastCalledWith("1234");
    expect(onComplete).toHaveBeenCalledWith("1234");
  });

  it("opens Select, chooses an option, and closes with Escape", () => {
    const onValueChange = vi.fn();
    renderWithTheme(
      <Select
        aria-label="Framework"
        placeholder="Pick one"
        onValueChange={onValueChange}
        options={[
          { label: "Expo", value: "expo" },
          { label: "Next.js", value: "next" },
        ]}
      />,
    );

    const trigger = screen.getByRole("combobox", { name: "Framework" });
    expect(trigger.getAttribute("aria-expanded")).toBe("false");

    fireEvent.click(trigger);
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByRole("listbox")).toBeTruthy();

    fireEvent.click(screen.getByRole("option", { name: "Next.js" }));
    expect(onValueChange).toHaveBeenCalledWith("next");
    expect(trigger.getAttribute("aria-expanded")).toBe("false");

    fireEvent.click(trigger);
    fireEvent.keyDown(window, { key: "Escape" });
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
  });

  it("opens ContextMenu, runs item onSelect, and ignores disabled items", () => {
    const onEdit = vi.fn();
    const onDisabled = vi.fn();
    renderWithTheme(
      <ContextMenu
        aria-label="Row actions"
        trigger={<Text>More</Text>}
        items={[
          { label: "Edit", onSelect: onEdit },
          { type: "separator" },
          { label: "Archive", disabled: true, onSelect: onDisabled },
        ]}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Row actions" }));
    expect(screen.getByRole("menu")).toBeTruthy();

    fireEvent.click(screen.getByRole("menuitem", { name: "Archive" }));
    expect(onDisabled).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole("menuitem", { name: "Edit" }));
    expect(onEdit).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("menu")).toBeNull();
  });

  it("shows, auto-dismisses, and manually dismisses toasts via ToastProvider", () => {
    vi.useFakeTimers();
    try {
      renderWithTheme(
        <ToastProvider>
          <ToastTrigger />
        </ToastProvider>,
      );

      fireEvent.click(screen.getByText("Show toast"));
      expect(screen.getByRole("status").textContent).toContain("Saved");

      act(() => {
        vi.advanceTimersByTime(3000);
      });
      expect(screen.queryByRole("status")).toBeNull();

      fireEvent.click(screen.getByText("Show toast"));
      fireEvent.click(screen.getByRole("button", { name: "Dismiss" }));
      expect(screen.queryByRole("status")).toBeNull();
    } finally {
      vi.useRealTimers();
    }
  });

  it("supports Button busy/loading text, icon slots, link tone, primary-bordered, and icon controlSize", () => {
    const onPress = vi.fn();
    renderWithTheme(
      <>
        <Button busy busyText="Saving..." onPress={onPress}>
          Save
        </Button>
        <Button
          tone="primary-bordered"
          leftIcon={<span data-testid="left-icon">L</span>}
          rightIcon={<span data-testid="right-icon">R</span>}
        >
          Action
        </Button>
        <Button tone="link">Forgot password?</Button>
        <Button controlSize="icon" aria-label="Close">
          ×
        </Button>
      </>,
    );

    const busyBtn = screen.getByText("Saving...");
    expect(busyBtn.closest('[aria-busy="true"]')).toBeTruthy();
    expect(busyBtn.getAttribute("style") ?? "").not.toContain("color: inherit");
    fireEvent.click(busyBtn);
    expect(onPress).not.toHaveBeenCalled();

    const actionText = screen.getByText("Action");
    expect(actionText.getAttribute("style") ?? "").not.toContain(
      "color: inherit",
    );
    expect(screen.getByTestId("left-icon")).toBeTruthy();
    expect(screen.getByTestId("right-icon")).toBeTruthy();
    expect(screen.getByText("Forgot password?")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Close" })).toBeTruthy();
  });

  it("applies Button controlSize without @tamagui/button size='$true' collapse or scale transform (#18, #19)", () => {
    renderWithTheme(
      <>
        <Button controlSize="sm" tone="primary">
          Small
        </Button>
        <Button controlSize="md" tone="primary">
          Medium
        </Button>
        <Button controlSize="lg" tone="primary">
          Send code
        </Button>
        <Button controlSize="icon" tone="outline" aria-label="Plus">
          +
        </Button>
        <Input controlSize="lg" placeholder="Large input" />
        <TextArea controlSize="lg" placeholder="Large textarea" />
        <CardSurface paddingPreset="lg" data-testid="padded-card">
          Card body
        </CardSurface>
      </>,
    );

    const lgButton = screen.getByRole("button", { name: "Send code" });
    expect(lgButton.getAttribute("aria-disabled")).toBeNull();
    const lgClasses = lgButton.className;
    const lgStyle = lgButton.getAttribute("style") ?? "";
    expect(lgClasses).not.toContain("_h-t-size-true");
    expect(lgClasses).not.toContain("_pr-t-space-tru");
    expect(lgClasses).not.toContain("_pl-t-space-tru");
    expect(lgStyle).not.toMatch(/scale\s*\(\s*(sm|md|lg|icon)\s*\)/);
    expect(lgClasses).toContain("_h-56px");
    expect(lgClasses).toContain("_btlr-");

    const smButton = screen.getByRole("button", { name: "Small" });
    expect(smButton.className).toContain("_h-36px");

    const mdButton = screen.getByRole("button", { name: "Medium" });
    expect(mdButton.className).toContain("_h-48px");

    const iconButton = screen.getByRole("button", { name: "Plus" });
    expect(iconButton.className).toContain("_h-40px");
    expect(iconButton.className).toContain("_w-40px");

    const lgInput = screen.getByPlaceholderText("Large input");
    expect(lgInput.className).not.toContain("_h-t-size-true");
    expect(lgInput.className).toContain("_h-56px");

    const lgTextArea = screen.getByPlaceholderText("Large textarea");
    expect(lgTextArea.className).not.toContain("_h-t-size-true");
    expect(lgTextArea.className).toContain("_mih-128px");

    const card = screen.getByTestId("padded-card");
    expect(card.getAttribute("style") ?? "").not.toContain("inset:");
    expect(card.className).not.toContain("_inset-");
  });

  it("renders Input leftIcon and rightIcon slots", () => {
    renderWithTheme(
      <Input
        placeholder="Search"
        leftIcon={<span data-testid="search-icon">Q</span>}
        rightIcon={<span data-testid="clear-icon">×</span>}
      />,
    );
    expect(screen.getByPlaceholderText("Search")).toBeTruthy();
    expect(screen.getByTestId("search-icon")).toBeTruthy();
    expect(screen.getByTestId("clear-icon")).toBeTruthy();
  });

  it("sets numeric inputMode and importantForAutofill on OTPInput", () => {
    renderWithTheme(<OTPInput length={6} aria-label="OTP" />);
    const input = screen.getByLabelText("OTP");
    expect(input.getAttribute("inputmode")).toBe("numeric");
  });

  it("renders Progress percentage label when showLabel is true", () => {
    renderWithTheme(
      <Progress value={68} showLabel labelPosition="top" aria-label="Upload" />,
    );
    expect(screen.getByText("68%")).toBeTruthy();
    expect(screen.getByText("Upload")).toBeTruthy();
  });

  it("cycles Sheet snapPoints and renders scrollable body with sticky footer", () => {
    const onSnapChange = vi.fn();
    renderWithTheme(
      <Sheet
        open
        scrollable
        title="Details"
        snapPoints={[0.4, 0.85]}
        onSnapChange={onSnapChange}
        footer={<Text>Sticky footer</Text>}
      >
        <Text>Scrollable body</Text>
      </Sheet>,
    );
    expect(screen.getByText("Scrollable body")).toBeTruthy();
    expect(screen.getByText("Sticky footer")).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "Resize sheet" }));
    expect(onSnapChange).toHaveBeenCalledWith(1, 0.85);
  });

  it("supports Select and ContextMenu sheet presentation with label/title/cancel", () => {
    renderWithTheme(
      <>
        <Select
          label="Country"
          presentation="sheet"
          options={[{ label: "India", value: "in" }]}
        />
        <ContextMenu
          aria-label="Actions"
          title="Item options"
          cancelLabel="Close menu"
          presentation="sheet"
          trigger={<Text>Open menu</Text>}
          items={[{ label: "Share" }]}
        />
      </>,
    );

    expect(screen.getByText("Country")).toBeTruthy();
    fireEvent.click(screen.getByRole("combobox", { name: "Country" }));
    expect(screen.getByRole("option", { name: "India" })).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "Actions" }));
    expect(screen.getByText("Item options")).toBeTruthy();
    expect(screen.getByText("Close menu")).toBeTruthy();
  });

  it("adds pulse class on animated Skeleton and calls ToastProvider renderPortal", () => {
    const renderPortal = vi.fn((node: ReactNode) => (
      <div data-testid="toast-portal">{node}</div>
    ));
    const { container } = renderWithTheme(
      <ToastProvider bottomOffset={64} renderPortal={renderPortal}>
        <Skeleton animated variant="text" />
        <ToastTrigger />
      </ToastProvider>,
    );

    expect(container.querySelector(".akara-skeleton-pulse")).toBeTruthy();
    fireEvent.click(screen.getByText("Show toast"));
    expect(renderPortal).toHaveBeenCalled();
    expect(screen.getByTestId("toast-portal")).toBeTruthy();
  });

  it("uses concrete color strings in themes so Tamagui native resolves in one pass (#22, #21)", () => {
    const concreteColor = /^(#[0-9a-fA-F]{6}|rgba?\([^)]+\))$/;

    for (const [themeName, theme] of Object.entries(tamaguiConfig.themes)) {
      const entries = Object.entries(theme);
      expect(entries.length).toBeGreaterThan(0);
      for (const [key, entry] of entries) {
        const val = String((entry as { val?: unknown })?.val ?? entry);
        expect(
          val.startsWith("$"),
          `theme "${themeName}".${key} must not be a $token reference (got ${val})`,
        ).toBe(false);
        expect(
          val,
          `theme "${themeName}".${key} must be a concrete color string`,
        ).toMatch(concreteColor);
      }

      const probes: Array<[string, string]> = [
        ["backgroundColor", "$surface"],
        ["backgroundColor", "$muted"],
        ["backgroundColor", "$primary"],
        ["backgroundColor", "$overlay"],
        ["borderColor", "$borderColor"],
        ["color", "$color"],
        ["color", "$primaryForeground"],
        ["color", "$mutedForeground"],
      ];

      for (const [prop, token] of probes) {
        const resolved = getTokenForKey(
          prop,
          token,
          { resolveValues: "value" },
          { theme, conf: tamaguiConfig },
        );
        expect(
          String(resolved),
          `${themeName} ${prop}=${token} should resolve to a concrete color`,
        ).toMatch(concreteColor);
      }
    }
  });

  it("supports createAkaraConfig overrides and runtime brand sub-themes", () => {
    const custom = createAkaraConfig({
      brand: "emerald",
      fontFamilies: { heading: "DisplayFont", body: "BodyFont" },
      radius: { 3: 6, 4: 10 },
      colors: {
        light: { surface: "#fcfcfc" },
        dark: { background: "#0b1120" },
      },
      defaultFont: "heading",
    });

    expect(custom.themes.light.primary.val).toBe(brandPresets.emerald.light.primary);
    expect(custom.themes.dark.primary.val).toBe(brandPresets.emerald.dark.primary);
    expect(custom.themes.light.surface.val).toBe("#fcfcfc");
    expect(custom.themes.dark.background.val).toBe("#0b1120");
    expect(custom.fonts.heading.family).toBe("DisplayFont");
    expect(custom.fonts.body.family).toBe("BodyFont");
    expect(custom.tokens.radius[3].val).toBe(6);
    expect(custom.tokens.radius[4].val).toBe(10);
    expect(custom.settings.defaultFont).toBe("heading");

    // Default config remains unchanged on indigo.
    expect(tamaguiConfig.themes.light.primary.val).toBe(
      brandPresets.indigo.light.primary,
    );

    function ThemeProbe() {
      const theme = useTheme();
      return <span data-testid="theme-primary">{theme.primary.val}</span>;
    }

    render(
      <TamaguiProvider config={tamaguiConfig} defaultTheme="light">
        <Theme name="dark">
          <Theme name="rose">
            <ThemeProbe />
          </Theme>
        </Theme>
      </TamaguiProvider>,
    );

    expect(screen.getByTestId("theme-primary").textContent).toBe(
      brandPresets.rose.dark.primary,
    );
  });

  it("renders Spinner with accessible status role and inside busy Button", () => {
    const { container } = renderWithTheme(
      <>
        <Spinner controlSize="lg" tone="primary" aria-label="Syncing" />
        <Button busy busyText="Working...">
          Submit
        </Button>
      </>,
    );

    const status = screen.getByRole("status", { name: "Syncing" });
    expect(status.className).toContain("akara-spinner-spin");
    expect(container.querySelectorAll(".akara-spinner-spin").length).toBeGreaterThanOrEqual(2);
    expect(screen.getByText("Working...")).toBeTruthy();
  });

  it("selects options in RadioGroup via click and respects disabled items", () => {
    const onValueChange = vi.fn();
    renderWithTheme(
      <RadioGroup
        defaultValue="pro"
        onValueChange={onValueChange}
        aria-label="Plan"
      >
        <RadioItem value="free" label="Free" />
        <RadioItem value="pro" label="Pro" description="Unlimited projects" />
        <RadioItem value="enterprise" label="Enterprise" disabled />
      </RadioGroup>,
    );

    expect(screen.getByRole("radio", { name: "Pro" }).getAttribute("aria-checked")).toBe("true");
    fireEvent.click(screen.getByRole("radio", { name: "Free" }));
    expect(onValueChange).toHaveBeenCalledWith("free");
    expect(screen.getByRole("radio", { name: "Free" }).getAttribute("aria-checked")).toBe("true");

    fireEvent.click(screen.getByRole("radio", { name: "Enterprise" }));
    expect(onValueChange).toHaveBeenCalledTimes(1);
  });

  it("supports SearchInput clear button, debounced callback, and PasswordInput toggle", () => {
    vi.useFakeTimers();
    try {
      const onSearchChange = vi.fn();
      const onClear = vi.fn();
      renderWithTheme(
        <>
          <SearchInput
            placeholder="Find users"
            debounceMs={200}
            onSearchChange={onSearchChange}
            onClear={onClear}
          />
          <PasswordInput placeholder="Secret" />
        </>,
      );

      const search = screen.getByPlaceholderText("Find users") as HTMLInputElement;
      fireEvent.change(search, { target: { value: "alex" } });
      expect(onSearchChange).not.toHaveBeenCalled();
      act(() => {
        vi.advanceTimersByTime(200);
      });
      expect(onSearchChange).toHaveBeenCalledWith("alex");

      fireEvent.click(screen.getByRole("button", { name: "Clear search" }));
      expect(onClear).toHaveBeenCalled();
      expect(search.value).toBe("");

      const password = screen.getByPlaceholderText("Secret") as HTMLInputElement;
      expect(password.getAttribute("type")).toBe("password");
      fireEvent.click(screen.getByRole("button", { name: "Show password" }));
      expect(screen.getByRole("button", { name: "Hide password" }).getAttribute("aria-pressed")).toBe("true");
      expect(password.getAttribute("type")).toBe("text");
    } finally {
      vi.useRealTimers();
    }
  });

  it("expands and collapses Accordion items in single mode", () => {
    renderWithTheme(
      <Accordion defaultValue="faq-1">
        <Accordion.Item value="faq-1">
          <Accordion.Trigger>First question</Accordion.Trigger>
          <Accordion.Content>First answer</Accordion.Content>
        </Accordion.Item>
        <Accordion.Item value="faq-2" last>
          <Accordion.Trigger>Second question</Accordion.Trigger>
          <Accordion.Content>Second answer</Accordion.Content>
        </Accordion.Item>
      </Accordion>,
    );

    expect(screen.getByText("First answer")).toBeTruthy();
    expect(screen.queryByText("Second answer")).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "Second question" }));
    expect(screen.queryByText("First answer")).toBeNull();
    expect(screen.getByText("Second answer")).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "Second question" }));
    expect(screen.queryByText("Second answer")).toBeNull();
  });

  it("renders ListSection, AvatarGroup overflow, and StatCard", () => {
    renderWithTheme(
      <>
        <ListSection title="Account" footer="Managed by workspace">
          <ListItem title="Profile" />
          <ListItem title="Security" />
        </ListSection>
        <AvatarGroup
          max={2}
          items={[
            { name: "Alex Morgan" },
            { name: "Priya Rao" },
            { name: "Sam Lee" },
            { name: "Chris Wu" },
          ]}
        />
        <StatCard
          label="Active users"
          value="12,480"
          delta="+14%"
          deltaTone="positive"
          hint="vs last 30 days"
        />
      </>,
    );

    expect(screen.getByText("Account")).toBeTruthy();
    expect(screen.getByText("Profile")).toBeTruthy();
    expect(screen.getByText("Security")).toBeTruthy();
    expect(screen.getByText("Managed by workspace")).toBeTruthy();
    expect(screen.getByText("+2")).toBeTruthy();
    expect(screen.getByLabelText("2 more")).toBeTruthy();
    expect(screen.getByText("Active users")).toBeTruthy();
    expect(screen.getByText("12,480")).toBeTruthy();
    expect(screen.getByText("+14%")).toBeTruthy();
    expect(screen.getByText("vs last 30 days")).toBeTruthy();
  });
});
