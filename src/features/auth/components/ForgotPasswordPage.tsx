"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useForgotPasswordMutation } from "@/features/auth/hooks/use-auth-mutations";
import {
  forgotPasswordSchema,
  type ForgotPasswordSchema,
} from "@/features/auth/schemas/forgot-password-schema";

export function ForgotPasswordPage() {
  const mutation = useForgotPasswordMutation();
  const {
    formState: { errors },
    handleSubmit,
    register,
  } = useForm<ForgotPasswordSchema>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
  });

  return (
    <>
      <div className="mx-auto max-w-md py-10">
        <Card>
          <CardHeader>
            <CardTitle>Reset password</CardTitle>
            <CardDescription>
              We will send password reset instructions through the blog API.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit((data) => mutation.mutate(data))}>
              <FieldGroup>
                <Field data-invalid={Boolean(errors.email)}>
                  <FieldLabel htmlFor="email">Email</FieldLabel>
                  <Input
                    aria-invalid={Boolean(errors.email)}
                    id="email"
                    type="email"
                    {...register("email")}
                  />
                  <FieldError errors={[errors.email]} />
                </Field>
                <Button disabled={mutation.isPending} type="submit">
                  Send reset email
                </Button>
                {mutation.isSuccess ? (
                  <p className="text-muted-foreground text-sm">
                    Check your inbox for reset instructions.
                  </p>
                ) : null}
              </FieldGroup>
            </form>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
