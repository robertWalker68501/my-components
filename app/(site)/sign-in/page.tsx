import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function SignInPage() {
  return (
    <div className="flex flex-1 items-center justify-center px-4 py-16">
      <Card className="w-full max-w-md border-border/80">
        <CardHeader className="gap-2 text-center">
          <CardTitle className="font-heading text-xl">Sign in</CardTitle>
          <CardDescription>
            The sign-in form component will mount here, wired to Better Auth.
          </CardDescription>
        </CardHeader>
        <div className="flex flex-col gap-3 px-4 pb-6">
          <Button disabled className="w-full">
            Coming next
          </Button>
          <Button variant="ghost" className="w-full" asChild>
            <Link href="/">Back home</Link>
          </Button>
        </div>
      </Card>
    </div>
  );
}
