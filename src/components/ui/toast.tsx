"use client"

import * as React from "react"
import * as ToastPrimitives from "@radix-ui/react-toast"
import { X } from "lucide-react"
import { cn } from "@/lib/utils"

// Styled with plain CSS (`.toast*` in globals.css) — this site does not run
// Tailwind utilities, so utility classes here would have no effect.

const ToastProvider = ToastPrimitives.Provider

function ToastViewport({
  className,
  ...props
}: React.ComponentProps<typeof ToastPrimitives.Viewport>) {
  return (
    <ToastPrimitives.Viewport
      data-testid="toast-viewport"
      className={cn("toast-viewport", className)}
      {...props}
    />
  )
}

type ToastVariant = "default" | "destructive"

function Toast({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<typeof ToastPrimitives.Root> & {
  variant?: ToastVariant | null
}) {
  return (
    <ToastPrimitives.Root
      data-testid={`toast-${variant ?? "default"}`}
      className={cn("toast", variant === "destructive" && "toast-destructive", className)}
      {...props}
    />
  )
}

function ToastClose({
  className,
  ...props
}: React.ComponentProps<typeof ToastPrimitives.Close>) {
  return (
    <ToastPrimitives.Close
      aria-label="Close"
      className={cn("toast-close", className)}
      toast-close=""
      {...props}
    >
      <X aria-hidden="true" />
    </ToastPrimitives.Close>
  )
}

function ToastTitle({
  className,
  ...props
}: React.ComponentProps<typeof ToastPrimitives.Title>) {
  return <ToastPrimitives.Title className={cn("toast-title", className)} {...props} />
}

function ToastDescription({
  className,
  ...props
}: React.ComponentProps<typeof ToastPrimitives.Description>) {
  return (
    <ToastPrimitives.Description
      className={cn("toast-description", className)}
      {...props}
    />
  )
}

type ToastProps = React.ComponentProps<typeof Toast>

export {
  type ToastProps,
  ToastProvider,
  ToastViewport,
  Toast,
  ToastTitle,
  ToastDescription,
  ToastClose,
}
