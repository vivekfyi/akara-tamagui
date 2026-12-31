import type { StarterTamaguiConfig } from "../../src/config";

declare module "@tamagui/web" {
  interface TamaguiCustomConfig extends StarterTamaguiConfig {}
}

import {
  Alert,
  AlertDialog,
  Avatar,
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
  OTPInput,
  Progress,
  Select,
  Separator,
  Sheet,
  Skeleton,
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
    useToast,
  ];

  return [
    Alert,
    AlertDialog,
    Avatar,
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
    NativeAlertDialog,
    NativeContextMenu,
    NativeDialog,
    NativeSelect,
    NativeSheet,
    NativeSkeleton,
    OTPInput,
    Progress,
    Select,
    Separator,
    Sheet,
    Skeleton,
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
