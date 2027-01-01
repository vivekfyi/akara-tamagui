import { PresetPlayground } from "./PresetPlayground";
import {
  Accordion,
  Alert,
  AlertDialog,
  Avatar,
  AvatarGroup,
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
  ListItem,
  ListSection,
  OTPInput,
  PasswordInput,
  Progress,
  RadioGroup,
  SearchInput,
  Select,
  Separator,
  Sheet,
  Skeleton,
  Spinner,
  StatCard,
  Switch,
  Tabs,
  TamaguiProvider,
  Text,
  TextArea,
  Theme,
  ToastProvider,
  XStack,
  YStack,
  brandPresets,
  tamaguiConfig,
  useTheme,
  useToast,
  type BrandPresetName,
} from "akara-tamagui";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  useColorScheme,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

const BRAND_NAMES = Object.keys(brandPresets) as BrandPresetName[];

function Showcase({
  scheme,
  brand,
  onToggleScheme,
  onSelectBrand,
}: {
  scheme: "light" | "dark";
  brand: BrandPresetName;
  onToggleScheme: () => void;
  onSelectBrand: (brand: BrandPresetName) => void;
}) {
  const theme = useTheme();
  const toast = useToast();
  const [email, setEmail] = useState("alex@example.com");
  const [notes, setNotes] = useState("");
  const [otp, setOtp] = useState("123");
  const [framework, setFramework] = useState("expo");
  const [filterSelected, setFilterSelected] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [agree, setAgree] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [alertDialogOpen, setAlertDialogOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background?.val }}>
      <StatusBar style={scheme === "dark" ? "light" : "dark"} />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={{
            padding: 16,
            gap: 16,
            maxWidth: 720,
            width: "100%",
            alignSelf: "center",
          }}
        >
          <YStack gap="$3">
            <XStack flexWrap="wrap" alignItems="center" justifyContent="space-between" gap="$3">
              <YStack gap="$1">
                <Text variant="title">Akara</Text>
                <Text variant="muted">Component gallery</Text>
              </YStack>
              <Button tone="outline" controlSize="sm" onPress={onToggleScheme}>
                {scheme === "dark" ? "Light mode" : "Dark mode"}
              </Button>
            </XStack>
            <XStack flexWrap="wrap" gap="$2" alignItems="center">
              <Text variant="label">Brand</Text>
              {BRAND_NAMES.map((preset) => (
                <Chip
                  key={preset}
                  controlSize="sm"
                  selected={brand === preset}
                  onSelectedChange={() => onSelectBrand(preset)}
                >
                  {preset.charAt(0).toUpperCase() + preset.slice(1)}
                </Chip>
              ))}
            </XStack>
          </YStack>

          <PresetPlayground brand={brand} scheme={scheme} />

          <CardSurface variant="elevated" gap="$3">
            <Text variant="muted">Core components</Text>
            <Text variant="heading">Actions</Text>
            <XStack flexWrap="wrap" gap="$2" alignItems="center">
              <Button tone="primary" controlSize="sm">Primary</Button>
              <Button tone="primary-bordered" controlSize="sm">Bordered</Button>
              <Button tone="secondary" controlSize="sm">Secondary</Button>
              <Button tone="outline" controlSize="sm">Outline</Button>
              <Button tone="ghost" controlSize="sm">Ghost</Button>
              <Button tone="destructive" controlSize="sm">Delete</Button>
              <Button tone="primary" controlSize="sm" busy busyText="Saving...">Save</Button>
              <Button tone="outline" controlSize="icon" aria-label="Add">+</Button>
              <Button tone="link">Link action</Button>
            </XStack>
            <XStack flexWrap="wrap" gap="$2" alignItems="center">
              <Chip
                selected={filterSelected}
                onSelectedChange={setFilterSelected}
              >
                Filter pill
              </Chip>
              <Chip
                tone="accent"
                selected
                onRemove={() =>
                  toast.show({ tone: "info", title: "Chip removed" })
                }
              >
                Expo
              </Chip>
              <ContextMenu
                aria-label="More actions"
                trigger={
                  <Button tone="outline" controlSize="sm">
                    Menu ▾
                  </Button>
                }
                items={[
                  {
                    label: "Show toast",
                    onSelect: () =>
                      toast.show({
                        tone: "success",
                        title: "Saved",
                        description: "Triggered from ContextMenu.",
                      }),
                  },
                  { type: "separator" },
                  {
                    label: "Delete item",
                    destructive: true,
                    onSelect: () => setAlertDialogOpen(true),
                  },
                ]}
              />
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
                leftIcon={<Text variant="muted" aria-hidden>@</Text>}
              />
            </Field>
            <Field label="Framework" hint="Accessible dropdown select">
              <Select
                aria-label="Framework"
                value={framework}
                onValueChange={setFramework}
                options={[
                  { label: "Expo (iOS, Android, web)", value: "expo" },
                  { label: "Next.js (web)", value: "next" },
                  { label: "React Native CLI", value: "rn" },
                ]}
              />
            </Field>
            <Field label="Verification code" hint={`Value: ${otp || "(empty)"}`}>
              <OTPInput
                length={6}
                value={otp}
                onValueChange={setOtp}
                onComplete={(code) =>
                  toast.show({
                    tone: "success",
                    title: "Code entered",
                    description: code,
                  })
                }
              />
            </Field>
            <Field
              label="Notes"
              htmlFor="notes"
              error={
                notes.length > 0 && notes.length < 5
                  ? "Add at least 5 characters."
                  : undefined
              }
            >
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
            <YStack gap="$2">
              <Progress value={68} showLabel labelPosition="top" aria-label="Setup progress" />
              <Progress value={100} tone="success" controlSize="sm" showLabel aria-label="Complete" />
            </YStack>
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
              trailing={<Badge tone="success" controlSize="sm">Online</Badge>}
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
                <XStack flexWrap="wrap" gap="$2">
                  <Button tone="secondary" controlSize="sm" onPress={() => setDialogOpen(true)}>
                    Dialog
                  </Button>
                  <Button tone="destructive" controlSize="sm" onPress={() => setAlertDialogOpen(true)}>
                    AlertDialog
                  </Button>
                  <Button tone="outline" controlSize="sm" onPress={() => setSheetOpen(true)}>
                    Sheet
                  </Button>
                  <Button
                    tone="ghost"
                    controlSize="sm"
                    onPress={() =>
                      toast.show({
                        tone: "info",
                        title: "Snackbar",
                        description: "Auto-dismisses after 4 seconds.",
                      })
                    }
                  >
                    Toast
                  </Button>
                </XStack>
              </Tabs.Content>
              <Tabs.Content value="states" gap="$3">
                <XStack alignItems="center" gap="$3">
                  <Skeleton animated variant="circle" />
                  <YStack flex={1} gap="$2">
                    <Skeleton animated variant="text" width="60%" />
                    <Skeleton animated variant="text" width="90%" />
                  </YStack>
                </XStack>
                <EmptyState
                  title="Nothing here yet"
                  description="Create your first item to see it listed."
                  action={<Button controlSize="sm">Create item</Button>}
                />
              </Tabs.Content>
            </Tabs>
          </CardSurface>

          <CardSurface gap="$3">
            <Text variant="heading">New Primitives</Text>
            <SearchInput placeholder="Search components..." />
            <PasswordInput placeholder="Workspace password" />
            <RadioGroup
              defaultValue="pro"
              options={[
                { value: "free", label: "Starter", description: "Personal apps" },
                { value: "pro", label: "Pro", description: "Shared team libraries" },
              ]}
            />
            <XStack alignItems="center" justifyContent="space-between" gap="$3" flexWrap="wrap">
              <AvatarGroup
                max={3}
                items={[
                  { name: "Alex Morgan" },
                  { name: "Priya Rao", tone: "primary" },
                  { name: "Sam Lee", tone: "neutral" },
                  { name: "Chris Wu" },
                ]}
              />
              <XStack alignItems="center" gap="$2">
                <Spinner controlSize="sm" />
                <Text variant="caption" tone="muted">Syncing…</Text>
              </XStack>
            </XStack>
            <StatCard
              variant="muted"
              label="Active installs"
              value="18,420"
              delta="+12.4%"
              deltaTone="positive"
              hint="Last 30 days"
            />
          </CardSurface>

          <ListSection title="Settings" footer="Tap any row to inspect details.">
            <ListItem title="Appearance" subtitle="Indigo, Emerald, Amber, Rose" />
            <ListItem title="Notifications" subtitle="Push and email alerts" />
          </ListSection>

          <Accordion defaultValue="faq-1">
            <Accordion.Item value="faq-1">
              <Accordion.Trigger>Does this work on Android Fabric?</Accordion.Trigger>
              <Accordion.Content>
                Yes — themes use concrete color strings and zero colliding variant keys.
              </Accordion.Content>
            </Accordion.Item>
            <Accordion.Item value="faq-2" last>
              <Accordion.Trigger>Can I customize the brand color?</Accordion.Trigger>
              <Accordion.Content>
                Use createAkaraConfig or switch presets dynamically with Theme.
              </Accordion.Content>
            </Accordion.Item>
          </Accordion>
        </ScrollView>
      </KeyboardAvoidingView>

      <Dialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        title="Confirm action"
        description="This lightweight overlay supports backdrop dismiss and web Escape."
        footer={
          <>
            <Button tone="ghost" controlSize="sm" onPress={() => setDialogOpen(false)}>
              Cancel
            </Button>
            <Button tone="primary" controlSize="sm" onPress={() => setDialogOpen(false)}>
              Save
            </Button>
          </>
        }
      />

      <AlertDialog
        open={alertDialogOpen}
        onOpenChange={setAlertDialogOpen}
        tone="destructive"
        title="Delete item?"
        description="This action cannot be undone."
        confirmLabel="Delete"
        onConfirm={() =>
          toast.show({ tone: "danger", title: "Item deleted" })
        }
      />

      <Sheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        scrollable
        snapPoints={[0.45, 0.8]}
        title="Workspace member"
        description="Tap the handle to resize or manage permissions for Alex Morgan."
        footer={
          <Button tone="primary" controlSize="sm" onPress={() => setSheetOpen(false)}>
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
  const [brand, setBrand] = useState<BrandPresetName>("indigo");
  const scheme: "light" | "dark" =
    override ?? (systemScheme === "dark" ? "dark" : "light");

  return (
    <SafeAreaProvider>
      <TamaguiProvider config={tamaguiConfig} defaultTheme="light">
        <Theme name={scheme}>
          <Theme name={brand}>
            <ToastProvider>
              <Showcase
                scheme={scheme}
                brand={brand}
                onToggleScheme={() =>
                  setOverride(scheme === "dark" ? "light" : "dark")
                }
                onSelectBrand={setBrand}
              />
            </ToastProvider>
          </Theme>
        </Theme>
      </TamaguiProvider>
    </SafeAreaProvider>
  );
}
