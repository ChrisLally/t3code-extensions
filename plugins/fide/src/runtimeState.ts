import { useAtomValue } from "@effect/atom-react";
import * as Atom from "effect/reactivity/Atom";
import { useLayoutEffect } from "react";
import { appAtomRegistry } from "~/rpc/atomRegistry";

// Keep one committed snapshot available even when every contributing surface is closed.
export function runtimeState<T>(initial: T) {
  const atom = Atom.make(initial).pipe(Atom.keepAlive);
  return {
    useValue() {
      return useAtomValue(atom);
    },
    usePublish(value: T) {
      useLayoutEffect(() => {
        appAtomRegistry.set(atom, value);
      }, [value]);
      useLayoutEffect(() => () => {
        appAtomRegistry.set(atom, initial);
      }, []);
    },
  };
}
