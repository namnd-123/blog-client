import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { RegisterForm } from "@/features/auth/components/RegisterForm";

export function RegisterPage() {
  return (
    <>
      <div className="mx-auto flex max-w-md flex-col gap-6 py-10">
        <div className="text-center">
          <h1 className="text-3xl font-semibold">Create account</h1>
          <p className="text-muted-foreground mt-2 text-sm">
            Join Nam Notes to save, comment, and publish.
          </p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Register</CardTitle>
            <CardDescription>
              Create an account through the blog API.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <RegisterForm />
          </CardContent>
        </Card>
        <p className="text-muted-foreground text-center text-sm">
          Already have an account?{" "}
          <Link className="text-foreground font-medium" href="/login">
            Sign in
          </Link>
        </p>
      </div>
    </>
  );
}
