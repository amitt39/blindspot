import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cn } from "cn";
import { buttonVariants } from "./button-variants";

export function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}
