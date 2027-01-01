# Button, Input and Dialog composition

AKR-004 · [ADR 0003](../.itiha/decisions/0003-component-composition.md) · [Typed examples](../tests/types/component-contract.tsx)

A profile editor has one source of truth for the name, dialog visibility and save state. Changing how the UI looks must preserve those values, keyboard focus and accessible names.

## What ships in v0.7.1

The fixture's `SimpleEditor` uses the [public entry point](../src/index.tsx). Pass the same controlled values and callbacks to each presentation. For example, the Save button uses `loading` for an in-flight save and `disabled` for a blank name. Both conditions prevent duplicate or invalid submissions.

| Component | Current API | Evidence and gap |
| --- | --- | --- |
| [Button](../src/components/button.tsx) | `onPress`, `disabled`, `loading`, `loadingText`, `leftIcon`, `rightIcon`, `spinner` | Click and busy-state tests exist. Preserve the accessible name when replacing the label or spinner. |
| [Input](../src/components/input.tsx) | `value`, `onChangeText`, `onFocus`, `onBlur`, `ref`, `invalid`, icon slots | The icon wrapper forwards focus events. Device selection and focus during theme changes still need validation. The internal Tamagui `unstyled` setting prevents sizing collapse. |
| [Dialog](../src/components/dialog.tsx) | `open`, `onOpenChange`, `title`, `description`, `footer`, `dismissOnEscape`, `dismissOnBackdrop` | Escape, backdrop and closed-state tests exist. Focus containment and return remain qualification work. Use the separate NativeDialog adapter for native modal handling. |

## Proposed compound API

The fixture injects a proposed `Parts` interface into `CompoundEditor`. It deliberately covers just this flow. The following nested names are design targets. They are unavailable as imports from v0.7.1.

- **Button.Root** owns press, disabled, loading and accessibility state. **Button.Label** renders content without introducing a second focus or press target.
- **Input.Root** owns the controlled value, validation, name, ref and event callbacks. Exactly one **Input.Control** receives them through context. Its ref points to the actual editable element. Decorating a field must preserve that element's identity.
- **Dialog.Root** owns visibility and dismissal. **Dialog.Title** supplies a fallback name when no explicit label is present. **Dialog.Footer** positions actions without consuming their events. Restore focus to the opening control on close, or to a documented fallback if that control was removed.

Resolve presentation from the inherited theme, component defaults, selected variant, slot styling and explicit instance overrides, in that order. More local overrides win. In unstyled mode, suppress default visual treatments while retaining roles, label associations, focus indication, event guards and accessibility preferences. Consumer styles may change the focus indicator but must keep it visible. Switching modes must not remount the control. Keep existing simple props and the current precedence of `loading` over `busy` and `loadingText` over `busyText`.

## Acceptance trace

Replay each row against the simple example, styled parts and unstyled parts. Use the same parent state and event recorder. Compare the event order, count, focus target and accessible name rather than DOM structure.

| Action | Expected result in all three presentations |
| --- | --- |
| Activate “Edit profile” | One open request. The dialog is named “Edit profile”. Focus enters the “Display name” field once. |
| Type a character and switch presentation while focused | One change for that edit. The value, selection and focus survive the switch, with no additional change, blur or focus callbacks. |
| Clear the name and attempt to save | The named input reports invalid state. “Save” is disabled and never invokes the save callback. |
| Enter a valid name, focus Save and submit twice while saving | Leaving the input fires one blur. Only the first press invokes save. The busy control remains named “Save”. |
| Dismiss through an enabled Escape key, backdrop or Android back action in separate runs | One close request per dismissal. After the parent sets open to false, focus returns to “Edit profile”. An interior press or a disabled dismissal path does not close the dialog. |

Run `npm run check:types-aug` for the positive examples and negative cases covering duplicate value ownership, missing dialog state and invalid loading flags. This checks API shape only. AKR-010 and AKR-012 must execute the trace on web, iOS and Android with the actual implementations, including keyboard and screen reader checks. Record the results before claiming runtime parity.
