"use client";

import { useMutation } from "@tanstack/react-query";
import { uploadMedia } from "@/features/studio/api/studio";

export function useUploadMedia() {
  return useMutation({
    mutationFn: uploadMedia,
  });
}
