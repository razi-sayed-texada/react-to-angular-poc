import * as React from "react";

export function useForceUpdate(): [boolean, () => void] & {
  state: boolean;
  forceUpdate: () => void;
};

export function useIntersectionObserver(
  options: IntersectionObserverInit
): { ref: React.MutableRefObject<HTMLElement>; inView: boolean };
