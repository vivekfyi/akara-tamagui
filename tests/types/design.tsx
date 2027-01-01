import { AkaraDesign, DesignInput, DesignButton, type TokenLayer } from "../../src/design";

const custom: TokenLayer = { responsive: { xs: { radius: { control: 0 } } } };
export const form = (
  <AkaraDesign preset="cupertino" mode="contrast" overrides={custom}
    components={{ Button: { variants: { small: { controlSize: "sm" } } } }}>
    <DesignInput aria-label="Project" value="Akara" onChangeText={value => value.trim()} />
    <DesignButton designVariant="small" onPress={() => {}}>Save</DesignButton>
  </AkaraDesign>
);

// @ts-expect-error Appearance choices cannot change event handlers.
export const invalid = <AkaraDesign components={{ Button: { defaults: { onPress: () => {} } } }}>X</AkaraDesign>;
