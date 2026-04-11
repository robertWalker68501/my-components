import Link from "next/link";

import { SignUpForm } from "@/components/auth/sign-up-form";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata = {
  title: "Sign up",
};

export default function SignUpPage() {
  return (
    <div className="flex flex-1 items-center justify-center px-4 py-16">
      <Card className="w-full max-w-md border-border/80">
        <CardHeader className="gap-2 text-center">
          <CardTitle className="font-heading text-xl">Get started</CardTitle>
          <CardDescription>
            Create an account with your email and password.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 px-4 pb-6">
          <SignUpForm />
          <Button variant="ghost" className="w-full" asChild>
            <Link href="/">Back home</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
