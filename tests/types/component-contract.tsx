// AKR-004. Compile with npm run check:types-aug. Only the first example
// and its imports describe the shipped implementation.
import type { ComponentType, ReactNode } from "react";
import {
  Button, Dialog, Input,
  type ButtonProps, type DialogProps, type InputProps,
} from "../../src/index";

interface Editor {
  open: boolean;
  saving: boolean;
  name: string;
  setOpen: (next: boolean) => void;
  setName: (next: string) => void;
  save: () => void;
  onFocus: () => void;
  onBlur: () => void;
}

// Both presentations receive exactly the same controlled values and callbacks.
// Keep names explicit so a custom icon, spinner or title cannot erase them.
function bindings(state: Editor) {
  const trigger = {
    "aria-label": "Edit profile",
    onPress: () => state.setOpen(true),
  } satisfies ButtonProps;
  const dialog = {
    "aria-label": "Edit profile",
    open: state.open,
    onOpenChange: state.setOpen,
  } satisfies DialogProps;
  const input = {
    "aria-label": "Display name",
    value: state.name,
    onChangeText: state.setName,
    onFocus: state.onFocus,
    onBlur: state.onBlur,
    invalid: !state.name.trim(),
  } satisfies InputProps;
  const submit = {
    "aria-label": "Save",
    loading: state.saving,
    disabled: input.invalid,
    onPress: state.save,
  } satisfies ButtonProps;
  return { trigger, dialog, input, submit };
}

export function SimpleEditor({ state }: { state: Editor }) {
  const { trigger, dialog, input, submit } = bindings(state);
  return (
    <>
      <Button {...trigger}>Edit profile</Button>
      <Dialog
        {...dialog}
        title="Edit profile"
        footer={<Button {...submit}>Save</Button>}
      >
        <Input {...input} />
      </Dialog>
    </>
  );
}

// Proposed slot contract, injected explicitly. These parts are NOT runtime
// exports of akara-tamagui v0.7.1. Narrow the fixture to this flow's surface.
type Bound = ReturnType<typeof bindings>;
type Root<Props> = ComponentType<Props & { children: ReactNode; unstyled?: boolean }>;
type Content = ComponentType<{ children: ReactNode }>;
interface Parts {
  Button: {
    Root: Root<Bound["trigger"] | Bound["submit"]>;
    Label: Content;
  };
  Input: {
    Root: Root<Bound["input"]>;
    Control: ComponentType<{ onChangeText?: never; value?: never }>;
  };
  Dialog: {
    Root: Root<Bound["dialog"]>;
    Title: Content;
    Footer: Content;
  };
}

export function CompoundEditor({
  state, parts, unstyled,
}: { state: Editor; parts: Parts; unstyled: boolean }) {
  const { trigger, dialog, input, submit } = bindings(state);
  const { Button: Action, Input: Field, Dialog: Modal } = parts;
  return (
    <>
      <Action.Root {...trigger} unstyled={unstyled}>
        <Action.Label>Edit profile</Action.Label>
      </Action.Root>
      <Modal.Root {...dialog} unstyled={unstyled}>
        <Modal.Title>Edit profile</Modal.Title>
        <Field.Root {...input} unstyled={unstyled}>
          <Field.Control />
        </Field.Root>
        <Modal.Footer>
          <Action.Root {...submit} unstyled={unstyled}>
            <Action.Label>Save</Action.Label>
          </Action.Root>
        </Modal.Footer>
      </Modal.Root>
    </>
  );
}

function invalidExamples(parts: Parts) {
  // @ts-expect-error The root owns the controlled value, never the slot.
  const duplicate = <parts.Input.Control value="duplicate" />;
  // @ts-expect-error A controlled dialog requires an explicit open state.
  const uncontrolled = <Dialog title="Missing state" />;
  // @ts-expect-error Loading is a boolean flag.
  const badBusy = <Button loading="true">Save</Button>;
  return [duplicate, uncontrolled, badBusy];
}
