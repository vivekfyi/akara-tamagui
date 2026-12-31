import type { StarterTamaguiConfig } from "../../src/config";

declare module "@tamagui/web" {
  interface TamaguiCustomConfig extends StarterTamaguiConfig {}
}

import {
  Accordion,
  Alert,
  AlertDialog,
  Avatar,
  AvatarGroup,
  Badge,
  Button,
  ButtonFrame,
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
  Text,
  TextArea,
  Toast,
  ToastProvider,
  XStack,
  YStack,
  brandPresets,
  createAkaraConfig,
  createAkaraThemes,
  useSpinnerColor,
  useTheme,
  useToast,
} from "../../src/index";
import {
  NativeAlertDialog,
  NativeContextMenu,
  NativeDialog,
  NativeSelect,
  NativeSheet,
  NativeSkeleton,
  NativeSpinner,
} from "../../src/native";

export function verifyStrictThemeAndExports() {
  const theme = useTheme();
  const primary: string = theme.primary.val;
  const danger: string = theme.danger.val;
  const info: string = theme.info.val;
  const focusRing: string = theme.focusRing.val;
  const mutedForeground: string = theme.mutedForeground.val;
  const customConfig = createAkaraConfig({
    brand: "emerald",
    radius: { 3: 8 },
    fontFamilies: { body: "System" },
  });
  const customThemes = createAkaraThemes({ brand: "rose" });

  void [
    primary,
    danger,
    info,
    focusRing,
    mutedForeground,
    brandPresets.amber.dark.primary,
    customConfig.themes.light.primary.val,
    customThemes.dark_emerald.primary,
    useSpinnerColor,
    useToast,
  ];

  return [
    Accordion,
    Alert,
    AlertDialog,
    Avatar,
    AvatarGroup,
    Badge,
    Button,
    ButtonFrame,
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
    NativeAlertDialog,
    NativeContextMenu,
    NativeDialog,
    NativeSelect,
    NativeSheet,
    NativeSkeleton,
    NativeSpinner,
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
    Text,
    TextArea,
    Toast,
    ToastProvider,
    XStack,
    YStack,
  ];
}
