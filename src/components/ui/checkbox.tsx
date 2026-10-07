"use client"

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox"
import { cn } from "@/lib/utils"
import { CheckIcon } from "lucide-react"

function Checkbox({ className, ...props }: CheckboxPrimitive.Root.Props) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "bencch-checkbox peer relative flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[3px] border-2 border-[#d6dcd3] bg-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#65904c] disabled:cursor-not-allowed disabled:opacity-50 data-checked:border-[#163606] data-checked:bg-[#163606] data-checked:text-white",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="grid place-content-center text-current transition-none [&>svg]:size-[14px]"
      >
        <CheckIcon strokeWidth={3} />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
