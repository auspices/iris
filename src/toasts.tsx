"use client";

import {
  createContext,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Portal } from "radix-ui";
import {
  ToastProvider,
  ToastViewport,
  Toast,
  ToastTitle,
  ToastDescription,
  ToastAction,
  ToastClose,
} from "./overlays.js";
import { Icon, PlainButton } from "./content.js";
import { Spinner } from "./base.js";

export type ToastMessage = {
  title: string;
  description?: ReactNode;
  tone?: "info" | "error" | "loading" | "success";
  duration?: number;
  action?: { label: string; onClick: () => void; altText?: string };
};
type Entry = ToastMessage & { id: number; revision: number };
type Notifications = {
  toast: (message: string | ToastMessage) => number;
  update: (id: number, message: ToastMessage) => void;
  dismiss: (id?: number) => void;
};
const Context = createContext<Notifications | null>(null);

export function useToast() {
  const value = useContext(Context);
  if (!value)
    throw new Error(
      "Wrap this part of the app in <Toaster> before calling useToast().",
    );
  return value;
}

export function Toaster({
  children,
  limit = 3,
  duration = 5000,
  position = "bottom-right",
}: {
  children: ReactNode;
  limit?: number;
  duration?: number;
  position?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
}) {
  const [queue, setQueue] = useState<Entry[]>([]);
  const next = useRef(0);
  const api = useMemo<Notifications>(
    () => ({
      toast(input) {
        const message = typeof input === "string" ? { title: input } : input;
        const id = ++next.current;
        setQueue((items) => [...items, { ...message, id, revision: 0 }]);
        return id;
      },
      update(id, message) {
        // Remount to restart Radix's timer and announce the new content.
        setQueue((items) =>
          items.map((item) =>
            item.id === id
              ? { ...message, id, revision: item.revision + 1 }
              : item,
          ),
        );
      },
      dismiss(id) {
        setQueue((items) =>
          id === undefined ? [] : items.filter((item) => item.id !== id),
        );
      },
    }),
    [],
  );
  return (
    <Context.Provider value={api}>
      <ToastProvider
        duration={duration}
        swipeDirection={position.endsWith("left") ? "left" : "right"}
      >
        {children}
        {queue
          .slice(0, Math.max(1, limit))
          .map(
            ({
              id,
              revision,
              title,
              description,
              action,
              tone = "info",
              duration,
            }) => (
              <Toast
                key={id + "-" + revision}
                open
                data-tone={tone}
                type={tone === "error" ? "foreground" : "background"}
                duration={
                  duration ?? (tone === "loading" ? Infinity : undefined)
                }
                onOpenChange={(open) => {
                  if (!open) api.dismiss(id);
                }}
              >
                {tone === "loading" && <Spinner />}
                {tone === "success" && <Icon name="check" />}
                <div className="iris-toast-message">
                  <ToastTitle>{title}</ToastTitle>
                  {description && (
                    <ToastDescription className="iris-toast-detail">
                      {description}
                    </ToastDescription>
                  )}
                </div>
                {action && (
                  <ToastAction asChild altText={action.altText ?? action.label}>
                    <PlainButton
                      className="iris-toast-action"
                      onClick={action.onClick}
                    >
                      {action.label}
                    </PlainButton>
                  </ToastAction>
                )}
                <ToastClose asChild>
                  <PlainButton
                    className="iris-toast-close"
                    aria-label="Dismiss"
                  >
                    <Icon name="close" />
                  </PlainButton>
                </ToastClose>
              </Toast>
            ),
          )}
        <Portal.Root asChild>
          <ToastViewport data-position={position} />
        </Portal.Root>
      </ToastProvider>
    </Context.Provider>
  );
}
