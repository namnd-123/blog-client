"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import {
  useProfile,
  useUpdateProfile,
} from "@/features/profile/hooks/use-profile";
import {
  profileSchema,
  type ProfileSchema,
} from "@/features/profile/schemas/profile-schema";

export function SettingsPage() {
  const profile = useProfile();
  const update = useUpdateProfile();
  const {
    formState: { errors },
    handleSubmit,
    register,
    reset,
  } = useForm<ProfileSchema>({
    resolver: zodResolver(profileSchema),
    defaultValues: { avatarUrl: "", bio: "", displayName: "" },
  });

  useEffect(() => {
    if (profile.data) {
      reset({
        avatarUrl: profile.data.avatarUrl ?? "",
        bio: profile.data.bio ?? "",
        displayName: profile.data.name,
      });
    }
  }, [profile.data, reset]);

  return (
    <>
      <section className="mx-auto max-w-2xl py-10">
        <h1 className="text-4xl font-semibold">Settings</h1>
        <form
          className="mt-6"
          onSubmit={handleSubmit((data) => update.mutate(data))}
        >
          <FieldGroup>
            <Field data-invalid={Boolean(errors.displayName)}>
              <FieldLabel htmlFor="displayName">Display name</FieldLabel>
              <Input
                aria-invalid={Boolean(errors.displayName)}
                id="displayName"
                {...register("displayName")}
              />
              <FieldError errors={[errors.displayName]} />
            </Field>
            <Field data-invalid={Boolean(errors.bio)}>
              <FieldLabel htmlFor="bio">Bio</FieldLabel>
              <textarea
                aria-invalid={Boolean(errors.bio)}
                className="border-input bg-background focus-visible:ring-ring min-h-28 w-full rounded-lg border px-3 py-2 text-sm outline-none focus-visible:ring-3"
                id="bio"
                {...register("bio")}
              />
              <FieldError errors={[errors.bio]} />
            </Field>
            <Field data-invalid={Boolean(errors.avatarUrl)}>
              <FieldLabel htmlFor="avatarUrl">Avatar URL</FieldLabel>
              <Input
                aria-invalid={Boolean(errors.avatarUrl)}
                id="avatarUrl"
                {...register("avatarUrl")}
              />
              <FieldError errors={[errors.avatarUrl]} />
            </Field>
            <Button disabled={update.isPending} type="submit">
              {update.isPending ? <Spinner data-icon="inline-start" /> : null}
              Save settings
            </Button>
          </FieldGroup>
        </form>
      </section>
    </>
  );
}
