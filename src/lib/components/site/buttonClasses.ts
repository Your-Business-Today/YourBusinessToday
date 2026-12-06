import {
  buttonBaseClasses,
  buttonLookClasses,
  buttonSizeClasses,
  destructiveClasses,
  iconButtonSizeClasses,
  type ButtonLook,
  type ButtonSize,
} from "./buttonLooks";

export type ButtonStyle = {
  look: ButtonLook;
  size: ButtonSize;
  isDestructive: boolean;
  isIconOnly: boolean;
};

export function classesForButton(style: ButtonStyle): string {
  const sizeClasses = style.isIconOnly
    ? iconButtonSizeClasses[style.size]
    : buttonSizeClasses[style.size];
  return [
    buttonBaseClasses,
    sizeClasses,
    buttonLookClasses[style.look],
    style.isDestructive ? destructiveClasses : "",
  ].join(" ");
}
