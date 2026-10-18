"use client";

import { useEffect } from "react";

import { Button } from "@/components/ui/button";
import { ButtonLink } from "@/components/ui/button-link";
import { Eyebrow } from "@/components/ui/eyebrow";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto flex min-h-[60vh] w-full max-w-6xl flex-col justify-center px-5 py-24 sm:px-6 lg:px-8">
      <Eyebrow>Error</Eyebrow>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight">
        This page did not finish loading.
      </h1>
      <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
        You can try again, or go back to the homepage and continue from there.
      </p>
      {error.digest ? (
        <p className="mt-3 text-sm text-muted-foreground">
          Reference: {error.digest}
        </p>
      ) : null}
      <div className="mt-8 flex flex-wrap gap-3">
        <Button
          type="button"
          className="h-11 rounded-md px-5"
          onClick={() => reset()}
        >
          Try again
        </Button>
        <ButtonLink href="/" variant="outline">
          Home
        </ButtonLink>
      </div>
    </div>
  );
}
