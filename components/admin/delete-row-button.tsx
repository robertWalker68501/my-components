"use client";

import { useRouter } from "next/navigation";
import * as React from "react";

import { deleteBlogPost } from "@/lib/admin/blog-actions";
import { deleteCatalogItem } from "@/lib/admin/catalog-actions";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

type Props = {
  label: string;
  itemLabel: string;
  itemId: string;
  /** Which server action to run (imported here so RSC parents never pass functions). */
  resource: "catalog" | "blog";
};

export function DeleteRowButton({
  label,
  itemLabel,
  itemId,
  resource,
}: Props) {
  const router = useRouter();
  const [error, setError] = React.useState<string | null>(null);
  const [pending, setPending] = React.useState(false);

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button type="button" variant="outline" size="sm" className="text-destructive">
          {label}
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete {itemLabel}?</AlertDialogTitle>
          <AlertDialogDescription>
            This cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        {error ? (
          <p className="text-destructive text-sm" role="alert">
            {error}
          </p>
        ) : null}
        <AlertDialogFooter>
          <AlertDialogCancel disabled={pending}>Cancel</AlertDialogCancel>
          <AlertDialogAction
            disabled={pending}
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            onClick={async (e) => {
              e.preventDefault();
              setError(null);
              setPending(true);
              const res =
                resource === "catalog"
                  ? await deleteCatalogItem(itemId)
                  : await deleteBlogPost(itemId);
              setPending(false);
              if (!res.ok) setError(res.error);
              else router.refresh();
            }}
          >
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
