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
import {
  loginSchema,
  type LoginSchema,
} from "@/features/auth/schemas/login-schema";
import { useLoginMutation } from "@/features/auth/hooks/use-auth-mutations";

export function LoginForm() {
  const {
    formState: { errors },
    handleSubmit,
    register,
  } = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const login = useLoginMutation();

  return (
    <form onSubmit={handleSubmit((data) => login.mutate(data))}>
      <FieldGroup>
        <Field data-invalid={Boolean(errors.email)}>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input
            aria-invalid={Boolean(errors.email)}
            autoComplete="email"
            id="email"
            placeholder="you@example.com"
            type="email"
            {...register("email")}
          />
          <FieldError errors={[errors.email]} />
        </Field>

        <Field data-invalid={Boolean(errors.password)}>
          <FieldLabel htmlFor="password">Password</FieldLabel>
          <Input
            aria-invalid={Boolean(errors.password)}
            autoComplete="current-password"
            id="password"
            placeholder="••••••••"
            type="password"
            {...register("password")}
          />
          <FieldError errors={[errors.password]} />
        </Field>

        <Button disabled={login.isPending} type="submit">
          {login.isPending ? <Spinner data-icon="inline-start" /> : null}
          Sign in
        </Button>
        {login.error ? (
          <p className="text-destructive text-sm">{login.error.message}</p>
        ) : null}
      </FieldGroup>
    </form>
  );
}
