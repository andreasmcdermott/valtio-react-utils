import type { ProxyValue } from "@/types/proxyValue";
import { useSnapshot } from "valtio";

export const useUnwrap = <T>(v$: ProxyValue<T>) => useSnapshot(v$).v;