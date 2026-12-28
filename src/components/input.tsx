import { Input as TamaguiInput, styled } from "tamagui";

export const Input = styled(TamaguiInput, {
  name: "StarterInput",
  backgroundColor: "$surface",
  borderColor: "$borderColor",
  borderRadius: "$4",
  color: "$color",
  height: 48,
  paddingHorizontal: "$4",
  focusStyle: {
    borderColor: "$primary",
    borderWidth: 2,
    outlineWidth: 0,
  },
});
