import { Input as TamaguiInput } from "@tamagui/input";
import { styled } from "@tamagui/core";

export const Input = styled(TamaguiInput, {
  name: "StarterInput",
  backgroundColor: "$surface",
  borderColor: "$borderColor",
  borderRadius: "$3",
  color: "$color",
  height: 48,
  paddingHorizontal: "$4",
  focusStyle: {
    borderColor: "$primary",
    borderWidth: 2,
    outlineWidth: 0,
  },
});
