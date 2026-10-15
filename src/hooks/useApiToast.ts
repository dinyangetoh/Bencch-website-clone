"use client";

import { useCallback } from "react";
import { getErrorMessage } from "@/helpers/api/errorHelpers";
import { useToast } from "@/hooks/useToast";

type SuccessToastInput = { title: string; description?: string };

export type UseApiToastReturn = {
  /** Show a default-variant toast for a successful action. */
  successToast: (input: SuccessToastInput) => void;
  /** Parse `error` via `getErrorMessage` and show a destructive toast. */
  errorToast: (error: unknown, title?: string) => void;
};

/** Same API as bencch-client-app-web `hooks/useApiToast.ts`. */
export function useApiToast(): UseApiToastReturn {
  const { toast } = useToast();

  const successToast = useCallback(
    ({ title, description }: SuccessToastInput) => {
      toast({ title, description, variant: "default", duration: 6000 });
    },
    [toast],
  );

  const errorToast = useCallback(
    (error: unknown, title = "Something went wrong") => {
      toast({
        title,
        description: getErrorMessage(error),
        variant: "destructive",
        duration: 8000,
      });
    },
    [toast],
  );

  return { successToast, errorToast };
}
