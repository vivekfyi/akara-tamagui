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
  ListItem,
  Separator,
  Sheet,
  Skeleton,
  Switch,
  Tabs,
  TamaguiProvider,
  Text,
  TextArea,
  Theme,
  XStack,
  YStack,
  tamaguiConfig,
  useTheme,
} from "@vivekfyi/tamagui-starter-ui";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  useColorScheme,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

function Showcase({
  scheme,
  onToggleScheme,
}: {
  scheme: "light" | "dark";
  onToggleScheme: () => void;
}) {
  const theme = useTheme();
  const [email, setEmail] = useState("alex@example.com");
  const [notes, setNotes] = useState("");
  const [notifications, setNotifications] = useState(true);
  const [agree, setAgree] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background.val }}>
      <StatusBar style={scheme === "dark" ? "light" : "dark"} />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={{ padding: 16, gap: 16, maxWidth: 720, width: "100%", alignSelf: "center" }}
        >
          <XStack alignItems="center" justifyContent="space-between" gap="$3">
            <YStack gap="$1">
              <Text variant="title">Starter UI</Text>
              <Text variant="muted">iOS, Android, and web fixture</Text>
            </YStack>
            <Button tone="outline" scale="sm" onPress={onToggleScheme}>
              {scheme === "dark" ? "Light mode" : "Dark mode"}
            </Button>
          </XStack>

          <CardSurface variant="elevated" gap="$3">
            <Text variant="heading">Actions</Text>
            <XStack flexWrap="wrap" gap="$2">
              <Button tone="primary" scale="sm">Primary</Button>
              <Button tone="secondary" scale="sm">Secondary</Button>
              <Button tone="outline" scale="sm">Outline</Button>
              <Button tone="ghost" scale="sm">Ghost</Button>
              <Button tone="destructive" scale="sm">Delete</Button>
              <Button tone="primary" scale="sm" disabled>Disabled</Button>
            </XStack>
          </CardSurface>

          <CardSurface gap="$3">
            <Text variant="heading">Forms</Text>
            <Field label="Email" htmlFor="email" required hint="Used for sign-in">
              <Input
                id="email"
                value={email}
                onChangeText={setEmail}
                placeholder="you@example.com"
                autoCapitalize="none"
              />
            </Field>
            <Field label="Notes" htmlFor="notes" error={notes.length > 0 && notes.length < 5 ? "Add at least 5 characters." : undefined}>
              <TextArea
                id="notes"
                value={notes}
                onChangeText={setNotes}
                invalid={notes.length > 0 && notes.length < 5}
                placeholder="Optional project notes..."
              />
            </Field>
            <Switch
              checked={notifications}
              onCheckedChange={setNotifications}
              label="Push notifications"
            />
            <Checkbox
              checked={agree}
              onCheckedChange={setAgree}
              label="Sync theme with system appearance"
            />
          </CardSurface>

          <CardSurface gap="$3">
            <Text variant="heading">Feedback &amp; Identity</Text>
            <XStack flexWrap="wrap" gap="$2">
              <Badge tone="neutral">Neutral</Badge>
              <Badge tone="accent">New</Badge>
              <Badge tone="success">Active</Badge>
              <Badge tone="warning">Review</Badge>
              <Badge tone="danger">Error</Badge>
              <Badge tone="info">Info</Badge>
            </XStack>
            <Alert tone="info" title="Info" description="Tokens share cleanly via /config." />
            <Alert tone="danger" title="Action required" description="Review signing settings before release." />
            <Separator />
            <ListItem
              leading={<Avatar name="Alex Morgan" tone="accent" />}
              title="Alex Morgan"
              subtitle="Product designer · Owner"
              trailing={<Badge tone="success" scale="sm">Online</Badge>}
              onPress={() => setSheetOpen(true)}
            />
          </CardSurface>

          <CardSurface gap="$3">
            <Text variant="heading">Tabs &amp; Overlays</Text>
            <Tabs defaultValue="overlays" variant="segmented">
              <Tabs.List>
                <Tabs.Tab value="overlays">Overlays</Tabs.Tab>
                <Tabs.Tab value="states">States</Tabs.Tab>
              </Tabs.List>
              <Tabs.Content value="overlays" gap="$2">
                <XStack gap="$2">
                  <Button tone="secondary" onPress={() => setDialogOpen(true)}>
                    Open dialog
                  </Button>
                  <Button tone="outline" onPress={() => setSheetOpen(true)}>
                    Open sheet
                  </Button>
                </XStack>
              </Tabs.Content>
              <Tabs.Content value="states" gap="$3">
                <XStack alignItems="center" gap="$3">
                  <Skeleton variant="circle" />
                  <YStack flex={1} gap="$2">
                    <Skeleton variant="text" width="60%" />
                    <Skeleton variant="text" width="90%" />
                  </YStack>
                </XStack>
                <EmptyState
                  title="Nothing here yet"
                  description="Create your first item to see it listed."
                  action={<Button scale="sm">Create item</Button>}
                />
              </Tabs.Content>
            </Tabs>
          </CardSurface>
        </ScrollView>
      </KeyboardAvoidingView>

      <Dialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        title="Confirm action"
        description="This lightweight overlay supports backdrop dismiss and web Escape."
        footer={
          <>
            <Button tone="ghost" scale="sm" onPress={() => setDialogOpen(false)}>
              Cancel
            </Button>
            <Button tone="destructive" scale="sm" onPress={() => setDialogOpen(false)}>
              Confirm
            </Button>
          </>
        }
      />

      <Sheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        title="Workspace member"
        description="Manage permissions for Alex Morgan."
        footer={
          <Button tone="primary" scale="sm" onPress={() => setSheetOpen(false)}>
            Done
          </Button>
        }
      >
        <Text variant="body">Role: Owner</Text>
      </Sheet>
    </SafeAreaView>
  );
}

export default function App() {
  const systemScheme = useColorScheme();
  const [override, setOverride] = useState<"light" | "dark" | null>(null);
  const scheme: "light" | "dark" =
    override ?? (systemScheme === "dark" ? "dark" : "light");

  return (
    <SafeAreaProvider>
      <TamaguiProvider config={tamaguiConfig} defaultTheme="light">
        <Theme name={scheme}>
          <Showcase
            scheme={scheme}
            onToggleScheme={() =>
              setOverride(scheme === "dark" ? "light" : "dark")
            }
          />
        </Theme>
      </TamaguiProvider>
    </SafeAreaProvider>
  );
}
