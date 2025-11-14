import React, { useMemo } from "react";

export * from "./hooks";

export function toPx(value: number | string) {
  return Number.isFinite(value as number) ? `${value}px` : value;
}

export const sleep = (milliseconds?: number) =>
  new Promise(resolve => setTimeout(resolve, milliseconds));

export const NumberFormat = new Intl.NumberFormat("en-us", {
  style: "currency",
  currency: "USD",
});

export function isValidNumber(number: number | string | undefined): boolean {
  // disallow empty strings
  if (typeof number === "string" && number.trim() === "") {
    return false;
  }

  // disallow scientific notation
  if (typeof number === "string" && number.indexOf("e") !== -1) {
    return false;
  }

  try {
    const n = Number(number);

    return !Number.isNaN(n) && Number.isFinite(n);
  } catch (e) {
    return false;
  }
}

type OnKeyFunc = (
  key: number,
  callback: (event: React.KeyboardEvent) => void,
  handler: (event: React.KeyboardEvent) => void
) => (event: React.KeyboardEvent) => void;

export const onKey: OnKeyFunc = (key, callback, handler) => {
  return event => {
    if (event.which === key) {
      event.preventDefault();
      callback(event);
    }
    if (handler) {
      handler(event);
    }
  };
};

interface IOnKey {
  (
    callback?: (event: React.KeyboardEvent) => void,
    handler?: (event: React.KeyboardEvent) => void
  ): (event: React.KeyboardEvent) => void;
}

export const onSpace: IOnKey = (callback, handler) => {
  if (!callback || !handler) {
    return () => {};
  }

  return onKey(32, callback, handler);
}
  

export const onEnter: IOnKey = (callback, handler) => {
    if (!callback || !handler) {
    return () => {};
  }
  
  return onKey(13, callback, handler);
}
  

type IconType = string | React.ReactElement | React.ComponentType<any>;

export const useIcon = (icon: IconType) =>
  useMemo(() => {
    if (icon === undefined) return null;
    const isRenderable = ["string", "number", "boolean"].includes(typeof icon);

    return isRenderable || React.isValidElement(icon)
      ? icon
      : React.createElement(icon);
  }, [icon]);

export const isIcon = (node: React.ReactElement) => {
  if (!node || typeof node !== "object") return false;

  if (node.type === "svg") return true;

  if (typeof node.type === "function") {
    const fnStr = node.type.toString();
    return fnStr.includes("<svg") || fnStr.includes("createElement(\"svg\"");
  }

  return false;
};

export const onRadioKeyPress = (id: any) =>
  onSpace(() => {
    document?.querySelector<HTMLInputElement>(`#${id}`)?.click()
  });

export enum Sorting {
  Equal = 0,
  Greater = 1,
  Less = -1,
}

export enum TIMELINE_POSITION {
  LEFT = "left",
  RIGHT = "right",
  ALTERNATE = "alternate",
}

export enum TIMELINE_VARIANT {
  PRIMARY = "primary",
  DESTRUCTIVE = "destructive",
  CONFIRM = "confirm",
  WHITE = "white",
  SHOP = "shop",
  NONE = ""
}

export function isTestEnv() {
  return typeof process === "object" && process.env["NODE_ENV"] === "test";
}

export const MAX_OPTIONS_HEIGHT = 254;
const INPUT_HEIGHT = 38;
const BORDER_HEIGHT = 1;
export const MAX_RESULTS_BOX_HEIGHT = MAX_OPTIONS_HEIGHT + INPUT_HEIGHT + BORDER_HEIGHT * 2;
