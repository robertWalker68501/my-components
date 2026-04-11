"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { FormFieldControl } from "@/components/forms/FormFieldControl";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const schema = z.object({
  email: z.string().email("Enter a valid email."),
  bio: z.string().min(10, "Use at least 10 characters."),
  role: z.string().min(1, "Choose a role."),
});

type FormValues = z.infer<typeof schema>;

export function FormFieldControlPreview() {
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: "", bio: "", role: "" },
  });

  return (
    <Card className="mx-auto w-full max-w-md border-border/80 shadow-none">
      <CardHeader className="pb-2">
        <CardTitle className="font-heading text-base">Sample form</CardTitle>
        <CardDescription>
          Submit with empty fields to see validation, or fill them to pass.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form
          onSubmit={form.handleSubmit(() => {})}
          className="space-y-4"
          noValidate
        >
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
            name="bio"
            type="textarea"
            label="Bio"
            rows={3}
            description="Optional helper text under the field."
          />
          <FormFieldControl
            control={form.control}
            name="role"
            type="select"
            label="Role"
            placeholder="Select role"
            options={[
              { label: "Designer", value: "designer" },
              { label: "Engineer", value: "engineer" },
              { label: "Product", value: "product" },
            ]}
          />
          <Button type="submit" className="w-full sm:w-auto">
            Check validation
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
