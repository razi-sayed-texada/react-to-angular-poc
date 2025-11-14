import * as React from "react";

export type Size = "xs" | "sm" | "md" | "lg" | "xl";
export type ShopVariant = Variant | "shop";
export type Variant = "primary" | "destructive" | "confirm" | "delivery" | "pickup" | "task";

export interface RefProps<T = HTMLElement> {
  ref?: React.Ref<T>;
}
