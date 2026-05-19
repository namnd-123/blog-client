"use client";

import { zodResolver } from "@hookform/resolvers/zod";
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
import { useRegisterMutation } from "@/features/auth/hooks/use-auth-mutations";
import {
  registerSchema,
  type RegisterSchema,
} from "@/features/auth/schemas/register-schema";

export function RegisterForm() {
  const registerAccount = useRegisterMutation();
  const {
    formState: { errors },
    handleSubmit,
    register,
  } = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema),
    defaultValues: { displayName: "", email: "", password: "" },
  });

  return (
    <form onSubmit={handleSubmit((data) => registerAccount.mutate(data))}>
      <FieldGroup>
        <Field data-invalid={Boolean(errors.displayName)}>
          <FieldLabel htmlFor="displayName">Name</FieldLabel>
          <Input
            aria-invalid={Boolean(errors.displayName)}
            id="displayName"
            {...register("displayName")}
          />
          <FieldError errors={[errors.displayName]} />
        </Field>
        <Field data-invalid={Boolean(errors.email)}>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input
            aria-invalid={Boolean(errors.email)}
            autoComplete="email"
            id="email"
            type="email"
            {...register("email")}
          />
          <FieldError errors={[errors.email]} />
        </Field>
        <Field data-invalid={Boolean(errors.password)}>
          <FieldLabel htmlFor="password">Password</FieldLabel>
          <Input
            aria-invalid={Boolean(errors.password)}
            autoComplete="new-password"
            id="password"
            type="password"
            {...register("password")}
          />
          <FieldError errors={[errors.password]} />
        </Field>
        <Button disabled={registerAccount.isPending} type="submit">
          {registerAccount.isPending ? (
            <Spinner data-icon="inline-start" />
          ) : null}
          Create account
        </Button>
        {registerAccount.error ? (
          <p className="text-destructive text-sm">
            {registerAccount.error.message}
          </p>
        ) : null}
      </FieldGroup>
    </form>
  );
}
