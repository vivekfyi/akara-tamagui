import type { StarterTamaguiConfig } from "../../src/config";

declare module "@tamagui/web" {
  interface TamaguiCustomConfig extends StarterTamaguiConfig {}
}

import {
  Alert,
  Avatar,
  Badge,
  Button,
  CardSurface,
  Checkbox,
  Dialog,
  EmptyState,
  Field,
  Input,
  Label,
  ListItem,
  Separator,
  Sheet,
  Skeleton,
  Switch,
  Tabs,
  Text,
  TextArea,
  XStack,
  YStack,
  useTheme,
} from "../../src/index";

export function verifyStrictThemeAndExports() {
  const theme = useTheme();
  const primary: string = theme.primary.val;
  const danger: string = theme.danger.val;
  const info: string = theme.info.val;
  const focusRing: string = theme.focusRing.val;
  const mutedForeground: string = theme.mutedForeground.val;

  void [primary, danger, info, focusRing, mutedForeground];

  return [
    Alert,
    Avatar,
    Badge,
    Button,
    CardSurface,
    Checkbox,
    Dialog,
    EmptyState,
    Field,
    Input,
    Label,
    ListItem,
    Separator,
    Sheet,
    Skeleton,
    Switch,
    Tabs,
    Text,
    TextArea,
    XStack,
    YStack,
  ];
}
