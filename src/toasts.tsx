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
  /** Short notification summary. */
  title: string;
  /** Optional detail displayed after the title. */
  description?: ReactNode;
  /** Defaults to info. Loading persists by default and error is announced immediately. */
  tone?: "info" | "error" | "loading" | "success";
  /** Override the timeout in milliseconds for this message. */
  duration?: number;
  /** Optional action and accessible alternative, for example Undo. */
  action?: {
    /** Button text. */
    label: string;
    /** Run the action when the button is activated. */
    onClick: () => void;
    /** Announce another way to perform the action. Defaults to the label. */
    altText?: string;
  };
};
type Entry = ToastMessage & { id: number; revision: number };
type Notifications = {
  /** Enqueue text or a message and return its numeric ID. */
  toast: (message: string | ToastMessage) => number;
  /** Replace an active or queued message by ID and restart its timer. */
  update: (id: number, message: ToastMessage) => void;
  /** Remove one message by ID or omit the ID to clear the queue. */
  dismiss: (id?: number) => void;
};
const Context = createContext<Notifications | null>(null);

/** Access the nearest Toaster. toast returns an ID, update replaces a message and restarts its timer, and dismiss without an ID clears all. */
export function useToast() {
  const value = useContext(Context);
  if (!value)
    throw new Error(
      "Wrap this part of the app in <Toaster> before calling useToast().",
    );
  return value;
}

/** Mount once around consumers of useToast. Queued timers start when visible. Loading messages persist until updated or dismissed by default. */
export function Toaster({
  children,
  limit = 3,
  duration = 5000,
  position = "bottom-right",
}: {
  /** Descendants that may call useToast. */
  children: ReactNode;
  /** Maximum visible notifications. Defaults to three with a minimum of one. */
  limit?: number;
  /** Default timeout in milliseconds, starting when a message is shown. Defaults to 5000. */
  duration?: number;
  /** Viewport corner. Defaults to bottom-right. */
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
