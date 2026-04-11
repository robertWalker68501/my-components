"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import * as React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { FormFieldControl } from "@/components/forms/FormFieldControl";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import { authClient } from "@/lib/auth-client";

const signUpSchema = z
  .object({
    name: z.string().min(1, "Enter your name"),
    email: z.string().email("Enter a valid email address"),
    password: z
      .string()
      .min(8, "Use at least 8 characters")
      .max(128, "Password is too long"),
    confirmPassword: z.string().min(1, "Confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type SignUpValues = z.infer<typeof signUpSchema>;

export function SignUpForm() {
  const router = useRouter();
  const [rootError, setRootError] = React.useState<string | null>(null);

  const form = useForm<SignUpValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  return (
    <form
      className="space-y-6"
      onSubmit={form.handleSubmit(async ({ name, email, password }) => {
        setRootError(null);
        const { error } = await authClient.signUp.email({
          name,
          email,
          password,
          callbackURL: "/",
        });
        if (error) {
          setRootError(error.message ?? "Could not create your account.");
          return;
        }
        router.push("/");
        router.refresh();
      })}
      noValidate
    >
      <FieldGroup>
        <FormFieldControl
          control={form.control}
          name="name"
          type="text"
          label="Name"
          placeholder="Ada Lovelace"
          autoComplete="name"
        />
        <FormFieldControl
          control={form.control}
          name="email"
          type="email"
          label="Email"
          placeholder="you@example.com"
          autoComplete="email"
        />
        <FormFieldControl
          control={form.control}
          name="password"
          type="password"
          label="Password"
          autoComplete="new-password"
          description="At least 8 characters."
        />
        <FormFieldControl
          control={form.control}
          name="confirmPassword"
          type="password"
          label="Confirm password"
          autoComplete="new-password"
        />
      </FieldGroup>

      {rootError ? (
        <p className="text-destructive text-sm" role="alert">
          {rootError}
        </p>
      ) : null}

      <Button
        type="submit"
        className="w-full"
        disabled={form.formState.isSubmitting}
      >
        {form.formState.isSubmitting ? "Creating account…" : "Create account"}
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link
          href="/sign-in"
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          Sign in
        </Link>
      </p>
    </form>
  );
}
