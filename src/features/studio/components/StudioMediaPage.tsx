"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useUploadMedia } from "@/features/studio/hooks/use-media-upload";
import { BLOG_MEDIA_TYPE } from "@/types/blog";

export function StudioMediaPage() {
  const [file, setFile] = useState<File | null>(null);
  const [altText, setAltText] = useState("");
  const upload = useUploadMedia();

  return (
    <>
      <section className="mx-auto max-w-2xl py-10">
        <h1 className="text-4xl font-semibold">Media</h1>
        <div className="border-border bg-card mt-6 space-y-4 rounded-lg border p-5">
          <Input
            accept="image/*"
            onChange={(event) => setFile(event.target.files?.[0] ?? null)}
            type="file"
          />
          <Input
            onChange={(event) => setAltText(event.target.value)}
            placeholder="Alt text"
            value={altText}
          />
          <Button
            disabled={!file || upload.isPending}
            onClick={() =>
              file
                ? upload.mutate({
                    altText,
                    file,
                    type: BLOG_MEDIA_TYPE.postImage,
                  })
                : undefined
            }
            type="button"
          >
            Upload
          </Button>
          {upload.data ? (
            <p className="text-muted-foreground text-sm">
              Uploaded: {upload.data.url}
            </p>
          ) : null}
        </div>
      </section>
    </>
  );
}
