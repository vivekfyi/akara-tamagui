# Akara v0.7.1 compatibility baseline

AKR-002 · [Quality decision](../.itiha/decisions/0006-quality-and-delivery.md) · [Roadmap](../.itiha/board/vision.md)

The [catalog](../akara.manifest.json) lists **33 core modules, 41 runtime exports and 78 type exports** across those modules. The native entry point adds **seven adapters**. The strict augmentation fixture references all 48 runtime values. Its import checks alone cannot establish prop compatibility or behavior on a device.

## Qualification set for M3

These 18 existing components cover an editable form, a data view and a modal workflow. Each group shares test fixtures so a consumer can switch presets without changing the workflow. No component is marked qualified by this inventory.

| Board item | Six candidates | Evidence to collect |
| --- | --- | --- |
| AKR-010 | Button, Input, TextArea, Checkbox, Switch, RadioGroup | Submit, recover from validation, toggle and retry with keyboard, touch and screen reader. |
| AKR-011 | Text, CardSurface, Badge, Avatar, ListItem, Separator | Display long names, mirrored layout and large text without clipping or losing meaning. |
| AKR-012 | Tabs, Dialog, Sheet, Select, Toast, Progress | Navigate, select, dismiss, restore focus and announce outcomes. |

For AKR-013, evaluate each candidate against the [vision's readiness criteria](../.itiha/board/vision.md#how-we-measure-readiness). Record per-platform results, gaps and owners. Keep at least 15 passing candidates for the milestone. Include companion parts in their parent's workflow.

## Core compatibility map

The [root barrel](../src/index.tsx) exposes these values and types via `akara-tamagui`. Each module link opens its source. **Type** links to the value import in the [strict fixture](../tests/types/augmentation.test-d.ts). **Web** links to the start of the [jsdom test](../tests/components.test.tsx). Smoke rows use the shared light/dark render case. The final column proposes follow-up checks, not observed failures.

| Module | Runtime values | Public types | Type | Web evidence | Remaining risk to test |
| --- | --- | --- | --- | --- | --- |
| [accordion](../src/components/accordion.tsx) | `Accordion` | `AccordionContentProps`, `AccordionItemProps`, `AccordionProps`, `AccordionTriggerProps`, `AccordionType` | [8](../tests/types/augmentation.test-d.ts#L8) | Single-mode expand, replace and collapse ([903](../tests/components.test.tsx#L903)) | Multiple mode, controlled state and focus |
| [alert-dialog](../src/components/alert-dialog.tsx) | `AlertDialog` | `AlertDialogProps`, `AlertDialogTone` | [10](../tests/types/augmentation.test-d.ts#L10) | Alertdialog role, confirm and cancel ([421](../tests/components.test.tsx#L421)) | Focus return and destructive action ordering |
| [alert](../src/components/alert.tsx) | `Alert` | `AlertProps`, `AlertTone` | [9](../tests/types/augmentation.test-d.ts#L9) | Roles across tones ([189](../tests/components.test.tsx#L189)) | Screen reader announcement after updates |
| [avatar-group](../src/components/avatar-group.tsx) | `AvatarGroup` | `AvatarGroupItem`, `AvatarGroupProps` | [12](../tests/types/augmentation.test-d.ts#L12) | Overflow count and label ([928](../tests/components.test.tsx#L928)) | RTL order and large text |
| [avatar](../src/components/avatar.tsx) | `Avatar` | `AvatarProps`, `AvatarScale`, `AvatarTone` | [11](../tests/types/augmentation.test-d.ts#L11) | Initials and custom media ([163](../tests/components.test.tsx#L163)) | RTL initials, image failure and accessible names |
| [badge](../src/components/badge.tsx) | `Badge` | `BadgeProps`, `BadgeScale`, `BadgeTone` | [13](../tests/types/augmentation.test-d.ts#L13) | Light/dark smoke, text only ([83](../tests/components.test.tsx#L83)) | Contrast per tone and scaled labels |
| [button](../src/components/button.tsx) | `Button`, `ButtonFrame` | `ButtonProps` | [14](../tests/types/augmentation.test-d.ts#L14), [15](../tests/types/augmentation.test-d.ts#L15) | Press, disabled, loading, icon slots and dimensions via Button ([200](../tests/components.test.tsx#L200), [547](../tests/components.test.tsx#L547), [584](../tests/components.test.tsx#L584)) | Direct ButtonFrame use and focus during loading |
| [card](../src/components/card.tsx) | `CardSurface` | `CardSurfaceProps` | [16](../tests/types/augmentation.test-d.ts#L16) | Padding avoids inset collision ([584](../tests/components.test.tsx#L584)) | Interactive semantics, shadows and custom radii |
| [checkbox](../src/components/checkbox.tsx) | `Checkbox` | `CheckboxProps`, `CheckboxScale` | [17](../tests/types/augmentation.test-d.ts#L17) | Mixed state and keyboard toggle ([266](../tests/components.test.tsx#L266)) | Invalid-state announcements and controlled resets |
| [chip](../src/components/chip.tsx) | `Chip` | `ChipProps`, `ChipScale`, `ChipTone` | [18](../tests/types/augmentation.test-d.ts#L18) | Selection and independent removal ([397](../tests/components.test.tsx#L397)) | Keyboard removal and focus recovery |
| [context-menu](../src/components/context-menu.tsx) | `ContextMenu` | `ContextMenuAlign`, `ContextMenuItem`, `ContextMenuPresentation`, `ContextMenuProps` | [19](../tests/types/augmentation.test-d.ts#L19) | Item selection, disabled items and sheet presentation ([496](../tests/components.test.tsx#L496), [689](../tests/components.test.tsx#L689)) | RTL positioning and nested scroll containers |
| [dialog](../src/components/dialog.tsx) | `Dialog` | `DialogProps`, `OverlayInsets`, `OverlayModalRenderProps` | [20](../tests/types/augmentation.test-d.ts#L20) | Escape, backdrop and closed state ([337](../tests/components.test.tsx#L337), [377](../tests/components.test.tsx#L377)) | Focus containment and restoration |
| [empty-state](../src/components/empty-state.tsx) | `EmptyState` | `EmptyStateProps` | [21](../tests/types/augmentation.test-d.ts#L21) | Light/dark smoke, title only ([83](../tests/components.test.tsx#L83)) | Long descriptions and action layout |
| [field](../src/components/field.tsx) | `Field`, `Label` | `FieldProps`, `LabelProps` | [22](../tests/types/augmentation.test-d.ts#L22), [24](../tests/types/augmentation.test-d.ts#L24) | Error alert and HTML label association ([83](../tests/components.test.tsx#L83), [151](../tests/components.test.tsx#L151)) | Hint and error association on native targets |
| [input](../src/components/input.tsx) | `Input` | `InputProps` | [23](../tests/types/augmentation.test-d.ts#L23) | Large height and both icon slots ([584](../tests/components.test.tsx#L584), [641](../tests/components.test.tsx#L641)) | Selection, focus and validation during mode changes |
| [layout](../src/components/layout.tsx) | `Separator`, `XStack`, `YStack` | `SeparatorProps`, `XStackProps`, `YStackProps` | [34](../tests/types/augmentation.test-d.ts#L34), [45](../tests/types/augmentation.test-d.ts#L45), [46](../tests/types/augmentation.test-d.ts#L46) | Stacks and separators rendered as fixtures ([83](../tests/components.test.tsx#L83)) | Orientation, wrapping and RTL placement |
| [list-item](../src/components/list-item.tsx) | `ListItem` | `ListItemProps` | [25](../tests/types/augmentation.test-d.ts#L25) | Press and disabled state ([216](../tests/components.test.tsx#L216)) | Long secondary text and trailing actions |
| [list-section](../src/components/list-section.tsx) | `ListSection` | `ListSectionProps` | [26](../tests/types/augmentation.test-d.ts#L26) | Heading, children and footer ([928](../tests/components.test.tsx#L928)) | Heading semantics and long translations |
| [otp-input](../src/components/otp-input.tsx) | `OTPInput` | `OTPInputProps`, `OTPInputScale` | [27](../tests/types/augmentation.test-d.ts#L27) | Digit filtering, completion and numeric mode ([448](../tests/components.test.tsx#L448), [654](../tests/components.test.tsx#L654)) | Native autofill, paste and correction |
| [password-input](../src/components/password-input.tsx) | `PasswordInput` | `PasswordInputProps` | [28](../tests/types/augmentation.test-d.ts#L28) | Visibility toggle ([864](../tests/components.test.tsx#L864)) | Cursor retention and accessible toggle state |
| [progress](../src/components/progress.tsx) | `Progress` | `ProgressLabelPosition`, `ProgressProps`, `ProgressScale`, `ProgressTone` | [29](../tests/types/augmentation.test-d.ts#L29) | Clamped values, ARIA and percentage ([387](../tests/components.test.tsx#L387), [660](../tests/components.test.tsx#L660)) | Announcements and long localized labels |
| [radio-group](../src/components/radio-group.tsx) | `RadioGroup`, `RadioItem` | `RadioGroupProps`, `RadioItemProps`, `RadioOption`, `RadioOrientation`, `RadioSize` | [30](../tests/types/augmentation.test-d.ts#L30), [31](../tests/types/augmentation.test-d.ts#L31) | Selection and disabled children ([841](../tests/components.test.tsx#L841)) | Directional keys and RTL navigation |
| [search-input](../src/components/search-input.tsx) | `SearchInput` | `SearchInputProps` | [32](../tests/types/augmentation.test-d.ts#L32) | Clear and debounce ([864](../tests/components.test.tsx#L864)) | Pending timer on unmount and input composition |
| [select](../src/components/select.tsx) | `Select` | `SelectOption`, `SelectPresentation`, `SelectProps`, `SelectScale` | [33](../tests/types/augmentation.test-d.ts#L33) | Selection, Escape and sheet controls ([466](../tests/components.test.tsx#L466), [689](../tests/components.test.tsx#L689)) | Focus return and accessible selected state |
| [sheet](../src/components/sheet.tsx) | `Sheet` | `SheetProps` | [35](../tests/types/augmentation.test-d.ts#L35) | Escape, closed state, snap points and footer ([362](../tests/components.test.tsx#L362), [377](../tests/components.test.tsx#L377), [668](../tests/components.test.tsx#L668)) | Safe areas, soft keyboard and reduced motion |
| [skeleton](../src/components/skeleton.tsx) | `Skeleton` | `SkeletonProps` | [36](../tests/types/augmentation.test-d.ts#L36) | Pulse class ([717](../tests/components.test.tsx#L717)) | Reduced motion and cleanup |
| [spinner](../src/components/spinner.tsx) | `Spinner`, `useSpinnerColor` | `SpinnerProps`, `SpinnerSize`, `SpinnerTone` | [37](../tests/types/augmentation.test-d.ts#L37), [50](../tests/types/augmentation.test-d.ts#L50) | Status role and busy button via Spinner ([825](../tests/components.test.tsx#L825)) | Direct color hook overrides and announcements |
| [stat-card](../src/components/stat-card.tsx) | `StatCard` | `StatCardDeltaTone`, `StatCardProps` | [38](../tests/types/augmentation.test-d.ts#L38) | Label, value and positive delta ([928](../tests/components.test.tsx#L928)) | Negative indicators and large value overflow |
| [switch](../src/components/switch.tsx) | `Switch` | `SwitchProps`, `SwitchScale` | [39](../tests/types/augmentation.test-d.ts#L39) | Click, keyboard and disabled state ([230](../tests/components.test.tsx#L230)) | Native screen reader value and target size |
| [tabs](../src/components/tabs.tsx) | `Tabs` | `TabsContentProps`, `TabsListProps`, `TabsProps`, `TabsTabProps`, `TabsVariant` | [40](../tests/types/augmentation.test-d.ts#L40) | Click, Enter, selected state and both variants ([299](../tests/components.test.tsx#L299)) | Arrow keys, focus order and RTL |
| [text](../src/components/text.tsx) | `Text` | `TextProps` | [41](../tests/types/augmentation.test-d.ts#L41) | Light/dark smoke, content and variant rendering ([83](../tests/components.test.tsx#L83)) | Text scaling and font fallback |
| [textarea](../src/components/textarea.tsx) | `TextArea` | `TextAreaProps` | [42](../tests/types/augmentation.test-d.ts#L42) | Large minimum height ([584](../tests/components.test.tsx#L584)) | Multiline editing and keyboard resizing |
| [toast](../src/components/toast.tsx) | `Toast`, `ToastProvider`, `useToast` | `ToastOptions`, `ToastPosition`, `ToastProps`, `ToastProviderProps`, `ToastTone` | [43](../tests/types/augmentation.test-d.ts#L43), [44](../tests/types/augmentation.test-d.ts#L44), [52](../tests/types/augmentation.test-d.ts#L52) | Inline smoke, provider, hook, timeout, manual dismissal and portal ([83](../tests/components.test.tsx#L83), [522](../tests/components.test.tsx#L522), [717](../tests/components.test.tsx#L717)) | Queue order, live region and persistent actions |

## Native adapters

Import from `akara-tamagui/native`. These adapters have compile-time coverage in the same fixture. **None has a direct runtime test in the v0.7.1 component suite.** The core web cases above only exercise the shared controls. Collect iOS and Android evidence separately.

| Adapter | Props accepted by the wrapper | Type | Native behavior to verify |
| --- | --- | --- | --- |
| [NativeAlertDialog](../src/native.tsx#L84) | `AlertDialogProps` | [55](../tests/types/augmentation.test-d.ts#L55) | Back dismissal must never invoke the destructive action. |
| [NativeContextMenu](../src/native.tsx#L130) | `ContextMenuProps` | [56](../tests/types/augmentation.test-d.ts#L56) | Default sheet inside a scroll container avoids clipping and honors disabled items. |
| [NativeDialog](../src/native.tsx#L76) | `DialogProps` | [57](../tests/types/augmentation.test-d.ts#L57) | Android back dismisses once and focus returns to the trigger. |
| [NativeSelect](../src/native.tsx#L108) | `SelectProps<Value>` | [58](../tests/types/augmentation.test-d.ts#L58) | Default sheet preserves generic option identity and selection after scrolling. |
| [NativeSheet](../src/native.tsx#L94) | `SheetProps` | [59](../tests/types/augmentation.test-d.ts#L59) | Slide modal, native ScrollView, keyboard and back handling coexist. |
| [NativeSkeleton](../src/native.tsx#L152) | `SkeletonProps` | [60](../tests/types/augmentation.test-d.ts#L60) | Motion preference changes stop the loop and unmount removes the listener. |
| [NativeSpinner](../src/native.tsx#L216) | `NativeSpinnerProps` | [61](../tests/types/augmentation.test-d.ts#L61) | ActivityIndicator respects size mapping, explicit color and accessible label. |

## Migration safeguards

1. **Preserve the import boundary.** [Package exports](../package.json) resolve React Native to source and ESM consumers to built JavaScript. Keep the root and `/config` usable without importing `/native`. Check the packed artifact, declarations and `/manifest.json` in clean web and native consumers during AKR-005 and AKR-022. Preserve peer ranges and `sideEffects: false` unless a migration explicitly changes them.
2. **Keep existing themes addressable.** [Config tests](../tests/components.test.tsx#L734) cover concrete colors, the indigo default, configuration overrides and nested brand selection. Preserve the ten existing light/dark entries and four brand palettes when adding presets. AKR-003 and AKR-006 should test precedence for both root and named themes.
3. **Avoid silent component breakage.** Preserve compound access such as `Tabs.Tab` and `Accordion.Item`, as well as simple prop calls. Maintain `controlSize` and `paddingPreset` to avoid style collisions. The [sizing regression case](../tests/components.test.tsx#L584) checks class names. Add actual device measurements before claiming size parity. For AKR-004 and AKR-005, compile consumer examples including invalid prop combinations and compare public declarations.
4. **Separate web and device evidence.** [Test setup](../tests/setup.ts) stubs media queries in jsdom. AKR-009 must cover real responsive changes, motion preferences and visual comparisons for the six planned presets, three modes and three targets. Consolidate unresolved gaps in AKR-013 and AKR-018.

To reproduce the baseline, run `npm run verify -- --json` on v0.7.1. Inspect the catalog, export-parity, augmentation and runtime checks together. Revisit this matrix when exports or test locations change.
