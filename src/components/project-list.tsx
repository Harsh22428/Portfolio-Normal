"use client";

import { Button } from "@/components/ui/button";
import { type ReactNode, useEffect, useId, useRef, useState } from "react";

const INITIAL_PROJECT_COUNT = 6;
const PROJECT_GRID_CLASS = "grid grid-cols-1 gap-3 sm:grid-cols-2";

export function ProjectList({ cards }: { cards: readonly ReactNode[] }) {
  const [expanded, setExpanded] = useState(false);
  const additionalProjectsId = useId();
  const additionalProjectsRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const remainingCards = cards.slice(INITIAL_PROJECT_COUNT);

  useEffect(() => {
    if (expanded) {
      additionalProjectsRef.current?.focus({ preventScroll: true });
    } else if (buttonRef.current === document.activeElement) {
      buttonRef.current?.scrollIntoView({ block: "nearest" });
    }
  }, [expanded]);

  return (
    <div className="mx-auto max-w-[800px]">
      <div className={PROJECT_GRID_CLASS}>
        {cards.slice(0, INITIAL_PROJECT_COUNT)}
      </div>
      {remainingCards.length > 0 && (
        <>
          <div
            id={additionalProjectsId}
            ref={additionalProjectsRef}
            hidden={!expanded}
            tabIndex={-1}
            className="mt-3 focus:outline-none"
          >
            {expanded && (
              <div className={PROJECT_GRID_CLASS}>{remainingCards}</div>
            )}
          </div>
          <Button
            ref={buttonRef}
            type="button"
            variant="outline"
            className="mx-auto mt-6 flex w-fit"
            aria-expanded={expanded}
            aria-controls={additionalProjectsId}
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? "Show fewer projects" : "Show all projects"}
          </Button>
        </>
      )}
    </div>
  );
}
