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

  void [primary, danger, info, focusRing, mutedForeground, useToast];

  return [
    Alert,
    AlertDialog,
    Avatar,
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
