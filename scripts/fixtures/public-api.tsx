// Compile the distributed declarations via the same specifiers as consumers.
import { Button, Input, Dialog, type ButtonProps } from "akara-tamagui";
import { createAkaraThemes, type AkaraConfigOptions } from "akara-tamagui/config";
import { NativeDialog, NativeSpinner } from "akara-tamagui/native";

const options = {
  brand: "emerald",
  radius: { 3: 12 },
  colors: { dark: { primary: "#31f54b" } },
} satisfies AkaraConfigOptions;
const color: string = createAkaraThemes(options).dark_emerald.primary;
const save = { busy: false, controlSize: "md", tone: "primary" } satisfies ButtonProps;

export const form = (
  <Dialog open onOpenChange={open => { const visible: boolean = open; void visible; }}>
    <Input invalid={false} controlSize="md" placeholder="Email" />
    <Button {...save}>Continue</Button>
  </Dialog>
);
export const native = <NativeDialog open><NativeSpinner color={color} /></NativeDialog>;

// @ts-expect-error A controlled dialog requires a boolean open state.
export const invalid = <Dialog open="yes" />;
