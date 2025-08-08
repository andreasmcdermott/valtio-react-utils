import { useConstant } from "@/private/useConstant";
import { proxy } from "valtio";

export const useValue = <T>(initialValue: T) => {
  const v$ = useConstant(() => proxy({ v: initialValue }));
  return v$;
};
