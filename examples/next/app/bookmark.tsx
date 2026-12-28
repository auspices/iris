"use client";

import { useState, useRef } from "react";
import { Toggle, useToast } from "@auspices/iris";

export function Bookmark() {
  const [marked, setMarked] = useState(false);
  const { toast, dismiss } = useToast();
  const previous = useRef<number | undefined>(undefined);
  return (
    <Toggle
      pressed={marked}
      onPressedChange={(next) => {
        setMarked(next);
        if (previous.current !== undefined) dismiss(previous.current);
        previous.current = toast({
          title: next ? "Bookmarked" : "Bookmark removed",
          action: { label: "Undo", onClick: () => setMarked(!next) },
        });
      }}
    >
      Bookmark
    </Toggle>
  );
}
