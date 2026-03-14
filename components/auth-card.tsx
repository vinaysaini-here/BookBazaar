"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface AuthCardProps {
  googleEnabled: boolean;
  emailEnabled: boolean;
}

export function AuthCard({ googleEnabled, emailEnabled }: AuthCardProps) {
  const [email, setEmail] = useState("");
  const [pending, setPending] = useState(false);

  async function handleEmailSignIn() {
    setPending(true);
    await signIn("email", { email, callbackUrl: "/explore" });
    setPending(false);
  }

  return (
    <Card className="w-full max-w-xl p-8">
      <p className="text-sm uppercase tracking-[0.2em] text-muted">Authentication</p>
      <h1 className="mt-2 font-serif text-4xl">Access your marketplace account</h1>
      <p className="mt-4 text-sm leading-7 text-muted">
        Continue with Google or request a secure email magic link. Roles are managed inside your account profile.
      </p>
      <div className="mt-8 grid gap-4">
        {googleEnabled ? (
          <Button type="button" size="lg" onClick={() => signIn("google", { callbackUrl: "/explore" })}>
            Continue with Google
          </Button>
        ) : null}
        {emailEnabled ? (
          <div className="rounded-3xl border border-border p-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email address</Label>
              <Input id="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
            </div>
            <Button type="button" variant="secondary" className="mt-4 w-full" disabled={pending} onClick={handleEmailSignIn}>
              <Mail className="mr-2 size-4" />
              {pending ? "Sending magic link..." : "Continue with email"}
            </Button>
          </div>
        ) : null}
        {!googleEnabled && !emailEnabled ? (
          <div className="rounded-3xl border border-border p-4 text-sm text-muted">
            Configure Google OAuth or SMTP credentials in `.env.local` to enable sign in.
          </div>
        ) : null}
      </div>
    </Card>
  );
}
