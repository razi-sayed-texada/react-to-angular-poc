/* eslint consistent-return: 0 */
import { useState, useLayoutEffect, useRef, useMemo, useEffect } from "react";
import { useSpring, SpringProps } from "@react-spring/web";

export function useForceUpdate() {
  const [state, setState] = useState(false);

  return [
    state,
    function forceUpdate() {
      setState(state => !state);
    },
  ] as const;
}

export function useIntersectionObserver(options: IntersectionObserverInit | undefined) {
  const ref = useRef<Element>(null);
  const [inView, setInView] = useState(false);

  const observer = useMemo(
    () =>
      new IntersectionObserver(
        ([{ isIntersecting }]) => setInView(isIntersecting),
        options
      ),
    []
  );

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;
    observer.observe(element);
    return () => observer.unobserve(element);
  });

  return { ref, inView };
}

let id = 0;
export const useId = () => useState(() => ++id)[0];

// type AddEventListener<Key> = Key extends keyof HTMLElementEventMap
//   ? (e: HTMLElementEventMap[Key]) => any
//   : (e: Event) => any;

export function useEventListener<EventKey extends keyof HTMLElementEventMap>(
  target: Window | HTMLElement | Document,
  event: EventKey,
  listener: EventListener,
  deps = []
) {
  useLayoutEffect(() => {
    if (!listener || !target) return;

    target.addEventListener(event, listener);
    return () => {
      target.removeEventListener(event, listener);
    };
  }, [target, ...deps]);
}

export function useAutoId(id?: string, prefixId: string = "") {
  const generatedId = useId();
  return id || `${prefixId}-${generatedId}`;
}

export function useOnResize(
  callback: (this: Window, ev: WindowEventMap["resize"]) => void
) {
  useEffect(() => {
    window.addEventListener("resize", callback);
    return () => window.removeEventListener("resize", callback);
  }, [callback]);
}

export function useIsMounted() {
  const isMounted = useRef(false);
  const [, forceUpdate] = useForceUpdate();

  useLayoutEffect(() => {
    isMounted.current = true;
    forceUpdate();
    return () => {
      isMounted.current = false;
    };
  }, []);

  return () => isMounted.current;
}

export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(
    () => window.matchMedia(query).matches
  );

  useEffect(() => {
    const mediaQueryList = window.matchMedia(query);
    function onChange(ev: MediaQueryListEvent) {
      setMatches(ev.matches);
    }
    if (mediaQueryList.addEventListener) {
      mediaQueryList.addEventListener("change", onChange);
    } else {
      mediaQueryList.addListener(onChange);
    }
    return () => {
      if (mediaQueryList.removeEventListener) {
        mediaQueryList.removeEventListener("change", onChange);
      } else {
        mediaQueryList.removeListener(onChange);
      }
    };
  }, [query]);

  return matches;
}

export function useIsMobile() {
  const MOBILE_BREAKPOINT = 768;
  const isMobile = useMediaQuery(`(max-width: ${MOBILE_BREAKPOINT}px)`);
  return isMobile;
}

export function useStateToRef<State = any>(state: State) {
  const ref = useRef(state);

  useEffect(() => {
    ref.current = state;
  }, [state]);

  return ref;
}

interface IUseAutoHeight {
  open: boolean;
  springProps?: SpringProps;
}

export function useAutoHeight({ open, springProps }: IUseAutoHeight) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number>(0);

  useLayoutEffect(() => {
    if (contentRef.current) {
      setHeight(contentRef.current.scrollHeight);
    }
  }, [open]);

  const style = useSpring({
    height: open ? height : 0,
    ...springProps,
  } as any);

  return { style, contentRef };
}
