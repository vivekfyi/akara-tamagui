import { useEffect, useState } from "react";
import { AccessibilityInfo, Platform } from "react-native";
import { Button, Chip, Input, Text, XStack, YStack, type BrandPresetName } from "akara-tamagui";
import {
  AkaraDesign, DesignButton, DesignInput, useAkaraDesign,
  type DesignPreset, type DesignMode, type TokenLayer,
} from "akara-tamagui/design";

const presets = ["signature", "minimal", "expressive", "enterprise", "material", "cupertino"] as const;
const modes = ["light", "dark", "contrast"] as const;
const title = (s: string) => s === "contrast" ? "High contrast" : s.charAt(0).toUpperCase() + s.slice(1);

function Options<T extends string>({ label, values, value, select }: {
  label: string; values: readonly T[]; value: T; select: (next: T) => void;
}) {
  return (
    <YStack gap="$2">
      <Text variant="label">{label}</Text>
      <XStack flexWrap="wrap" gap="$2">
        {values.map(item => (
          <Chip key={item} selected={item === value} onSelectedChange={() => select(item)}
            aria-label={label + " " + title(item)}>{title(item)}</Chip>
        ))}
      </XStack>
    </YStack>
  );
}

// Choose the higher contrast ink for the custom fill, including interaction states.
function accent(hex: string): TokenLayer["colors"] {
  if (!/^#[0-9a-f]{6}$/i.test(hex)) return;
  const rgb = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
  const [r, g, b] = rgb.map(n => {
    const x = n / 255;
    return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
  });
  const black = 0.2126 * r + 0.7152 * g + 0.0722 * b > Math.sqrt(0.0525) - 0.05;
  const tint = (amount: number) => "#" + rgb.map(n =>
    Math.round(n + ((black ? 255 : 0) - n) * amount).toString(16).padStart(2, "0")
  ).join("");
  return { primary: hex, primaryForeground: black ? "#000000" : "#ffffff",
    primaryHover: tint(0.1), primaryPress: tint(0.2) };
}

function Sample({ draft, edit, save, saved }: {
  draft: string; edit: (value: string) => void; save: () => void; saved: boolean;
}) {
  const { tokens: t, preset } = useAkaraDesign();
  const c = t.colors;
  return (
    <YStack backgroundColor={c.background} borderColor={c.borderColor} borderWidth={1}
      borderRadius={t.radius.panel} padding={t.space.section} gap={t.space.gap} minWidth={0}>
      <Text variant="heading" color={c.color} fontFamily={t.typography.heading}>{title(preset)}</Text>
      <Text variant="label" color={c.color} fontFamily={t.typography.body}>Project name</Text>
      <DesignInput aria-label={title(preset) + " project name"} value={draft} onChangeText={edit}
        maxLength={60} onSubmitEditing={save} minWidth={0} width="100%" />
      <DesignButton disabled={!draft.trim()} onPress={save} aria-label={"Save " + title(preset) + " draft"}>
        {saved ? "Draft saved" : "Save draft"}
      </DesignButton>
      <Text variant="caption" color={c.mutedForeground}>
        {c.primary.toUpperCase()} · {t.space.control} padding · {t.radius.control > 100 ? "Pill" : t.radius.control + " radius"}
      </Text>
    </YStack>
  );
}

export function PresetPlayground({ brand, scheme }: { brand: BrandPresetName; scheme: "light" | "dark" }) {
  const [preset, setPreset] = useState<DesignPreset>("signature");
  const [mode, setMode] = useState<DesignMode | undefined>();
  const [compare, setCompare] = useState(false);
  const [custom, setCustom] = useState(false);
  const [hex, setHex] = useState("");
  const [font, setFont] = useState("preset");
  const [space, setSpace] = useState("preset");
  const [radius, setRadius] = useState("preset");
  const [draft, setDraft] = useState("Atlas");
  const [saved, setSaved] = useState(false);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    if (Platform.OS === "web") return;
    let active = true;
    const listener = AccessibilityInfo.addEventListener("reduceMotionChanged", setReduced);
    AccessibilityInfo.isReduceMotionEnabled().then(value => { if (active) setReduced(value); });
    return () => { active = false; listener.remove(); };
  }, []);

  const family = font === "serif" ? (Platform.OS === "ios" ? "Georgia" : "serif")
    : font === "mono" ? (Platform.OS === "ios" ? "Menlo" : "monospace") : undefined;
  const colors = accent(hex);
  const overrides: TokenLayer = {
    colors,
    typography: { body: family, heading: family },
    space: space === "preset" ? undefined : { control: Number(space), section: Number(space), gap: Number(space) / 2 },
    radius: radius === "preset" ? undefined : { control: Number(radius) },
  };
  function reset() {
    setHex(""); setFont("preset"); setSpace("preset"); setRadius("preset");
  }
  return (
    <YStack gap="$3">
      <XStack flexWrap="wrap" alignItems="center" justifyContent="space-between" gap="$2">
        <Text variant="heading">Preset playground</Text>
        <Chip selected={compare} onSelectedChange={setCompare}>Compare Material &amp; Cupertino</Chip>
      </XStack>
      {!compare && <Options label="Preset" values={presets} value={preset} select={setPreset} />}
      <Options label="Preview mode" values={modes} value={mode ?? scheme} select={setMode} />
      <XStack flexWrap="wrap" gap="$3">
        {(compare ? ["material", "cupertino"] as const : [preset]).map((choice, i) => (
          <YStack key={i} flexGrow={1} flexShrink={1} flexBasis={270} minWidth={0}>
            <AkaraDesign preset={choice} mode={mode ?? scheme} brand={brand}
              overrides={overrides} reduceMotion={reduced}>
              <Sample draft={draft} edit={value => { setDraft(value); setSaved(false); }}
                saved={saved} save={() => { if (draft.trim()) setSaved(true); }} />
            </AkaraDesign>
          </YStack>
        ))}
      </XStack>
      <Text variant="muted" aria-live="polite">
        {saved ? "Saved in this preview until you edit or reload." : "Edit the draft, then switch styles. Your text stays in the preview."}
      </Text>
      <XStack alignItems="center" flexWrap="wrap" gap="$2">
        <Button tone="outline" controlSize="sm" aria-expanded={custom} onPress={() => setCustom(!custom)}>
          {custom ? "Hide controls" : "Customize preview"}
        </Button>
        <Button tone="ghost" controlSize="sm" onPress={reset}>Reset overrides</Button>
      </XStack>
      {custom && (
        <YStack gap="$3" padding="$3" borderWidth={1} borderColor="$borderColor" borderRadius="$4">
          <Text variant="label">Button color</Text>
          <Input aria-label="Button color" placeholder="#164E63" autoCapitalize="none"
            value={hex} onChangeText={setHex} invalid={!!hex && !colors} />
          <Text variant="muted" aria-live="polite">
            {hex && !colors ? "Enter # and six hex digits. Using the brand color." :
              "Leave blank to follow the brand. Text adjusts to keep contrast."}
          </Text>
          <Options label="Typography" values={["preset", "serif", "mono"]} value={font} select={setFont} />
          <Options label="Spacing" values={["preset", "8", "16", "24"]} value={space} select={setSpace} />
          <Options label="Corner radius" values={["preset", "0", "8", "16", "28"]} value={radius} select={setRadius} />
        </YStack>
      )}
    </YStack>
  );
}
