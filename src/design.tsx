import { createContext, useContext, useSyncExternalStore, type ReactNode } from "react";
import { isWeb, Theme, useMedia } from "@tamagui/core";
import { Button, type ButtonProps } from "./components/button";
import { Input, type InputProps } from "./components/input";
import type { BrandPresetName } from "./config";
import { designColors, presetLayer, type DesignMode, type DesignPreset } from "./presets";
import { resolveTokens, type SemanticTokens, type TokenLayer } from "./semantic";

export type { DesignMode, DesignPreset, SemanticTokens, TokenLayer };

type Root = Pick<ButtonProps, "borderRadius" | "borderWidth" | "paddingHorizontal" | "height">;
type TextSlot = Pick<ButtonProps, "fontFamily" | "color">;
type Recipe<P> = {
  defaults?: P;
  variants?: Record<string, P>;
  slots?: { root?: Root; text?: TextSlot };
};
export interface ComponentDesign {
  Button?: Recipe<Root & TextSlot & Pick<ButtonProps, "tone" | "controlSize" | "fullWidth">>;
  Input?: Recipe<Root & TextSlot & Pick<InputProps, "controlSize">>;
}
export interface DesignProps {
  children: ReactNode;
  preset?: DesignPreset;
  mode?: DesignMode;
  brand?: BrandPresetName;
  overrides?: TokenLayer;
  components?: ComponentDesign;
  reduceMotion?: boolean;
}

interface Scope {
  preset: DesignPreset;
  mode: DesignMode;
  brand: BrandPresetName;
  tokens: SemanticTokens;
  layers: TokenLayer[];
  components: ComponentDesign[];
  reduceMotion: boolean;
}
const DesignContext = createContext<Scope | undefined>(undefined);
const preference = typeof matchMedia === "function" ? matchMedia("(prefers-reduced-motion: reduce)") : undefined;
function subscribe(update: () => void) {
  preference?.addEventListener?.("change", update);
  return () => preference?.removeEventListener?.("change", update);
}
const readMotion = () => Boolean(preference?.matches);
const serverMotion = () => false;

export function AkaraDesign(props: DesignProps) {
  const parent = useContext(DesignContext);
  const media = useMedia();
  const systemMotion = useSyncExternalStore(subscribe, readMotion, serverMotion);
  const preset = props.preset ?? parent?.preset ?? "signature";
  const mode = props.mode ?? parent?.mode ?? "light";
  const brand = props.brand ?? parent?.brand ?? "indigo";
  const reduceMotion = Boolean(systemMotion || parent?.reduceMotion || props.reduceMotion);
  const layers = [...(parent?.layers ?? []), props.overrides ?? {}];
  const components = [...(parent?.components ?? []), props.components ?? {}];
  const tokens = resolveTokens(designColors(mode, brand), [presetLayer(preset), ...layers], media, reduceMotion);
  const name = `${mode === "light" ? "light" : "dark"}_${brand}` as const;
  return (
    <DesignContext.Provider value={{ preset, mode, brand, tokens, layers, components, reduceMotion }}>
      <Theme name={name} forceClassName>{props.children}</Theme>
    </DesignContext.Provider>
  );
}

export function useAkaraDesign() {
  const scope = useContext(DesignContext);
  if (!scope) throw new Error("Wrap design components in AkaraDesign inside TamaguiProvider.");
  return scope;
}

function settings<P extends object>(recipes: (Recipe<P> | undefined)[], variant?: string) {
  const result: Partial<P> = {};
  for (const recipe of recipes) {
    Object.assign(result, recipe?.defaults, variant && recipe?.variants?.[variant],
      recipe?.slots?.root, recipe?.slots?.text);
  }
  return result;
}

export function DesignButton({ designVariant, ...props }: ButtonProps & { designVariant?: string }) {
  const { tokens: t, components } = useAkaraDesign();
  const defaults = settings(components.map(c => c.Button), designVariant);
  const tone = props.tone ?? defaults.tone ?? "primary";
  const size = props.controlSize ?? defaults.controlSize;
  const c = t.colors;
  const primary = tone === "primary";
  return (
    <Button
      borderRadius={t.radius.control}
      fontFamily={t.typography.body}
      {...(tone !== "link" && size !== "icon" && { paddingHorizontal: t.space.control })}
      {...(primary && {
        backgroundColor: c.primary, borderColor: c.primary, color: c.primaryForeground,
        hoverStyle: { backgroundColor: c.primaryHover, borderColor: c.primaryHover },
      })}
      focusVisibleStyle={{ outlineColor: c.focusRing, outlineWidth: 2, outlineStyle: "solid", outlineOffset: 2 }}
      {...(isWeb && {
        style: { transitionProperty: "transform", transitionDuration: `${t.motion.pressMs}ms` },
      })}
      {...defaults}
      {...props}
      pressStyle={{
        ...(primary && { backgroundColor: c.primaryPress, borderColor: c.primaryPress }),
        ...props.pressStyle,
        scale: t.motion.pressScale,
      }}
    />
  );
}

export function DesignInput({ designVariant, ...props }: InputProps & { designVariant?: string }) {
  const { tokens: t, components } = useAkaraDesign();
  const c = t.colors;
  return (
    <Input
      fontFamily={t.typography.body}
      color={c.color}
      placeholderTextColor={c.placeholderColor as InputProps["placeholderTextColor"]}
      {...(!props.leftIcon && !props.rightIcon && {
        paddingHorizontal: t.space.control, borderRadius: t.radius.control,
        backgroundColor: props.disabled ? c.muted : c.surface,
        borderColor: props.invalid ? c.danger : c.borderColor,
        focusStyle: { borderColor: c.focusRing, outlineColor: c.focusRing, outlineWidth: 2, outlineStyle: "solid" as const },
      })}
      {...settings(components.map(c => c.Input), designVariant)}
      {...props}
    />
  );
}
