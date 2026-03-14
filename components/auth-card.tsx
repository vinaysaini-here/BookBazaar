"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface AuthCardProps {
  googleEnabled: boolean;
}

export function AuthCard({ googleEnabled }: AuthCardProps) {
  const router = useRouter();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [credentialsPending, setCredentialsPending] = useState(false);

  async function handleCredentialsSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setCredentialsPending(true);

    try {
      if (mode === "signup") {
        const registerResponse = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, password })
        });

        const registerData = await registerResponse.json();

        if (!registerResponse.ok) {
          throw new Error(registerData.error || "Unable to create account");
        }
      }

      const signInResponse = await signIn("credentials", {
        email,
        password,
        redirect: false,
        callbackUrl: "/explore"
      });

      if (signInResponse?.error) {
        throw new Error("Invalid email or password");
      }

      toast.success(mode === "signup" ? "Account created" : "Signed in");
      router.push("/explore");
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Authentication failed");
    } finally {
      setCredentialsPending(false);
    }
  }

  return (
    <Card className="w-full max-w-xl p-8">
      <p className="text-sm uppercase tracking-[0.2em] text-muted">Authentication</p>
      <h1 className="mt-2 font-serif text-4xl">Sign up or log in to your marketplace account</h1>
      <p className="mt-4 text-sm leading-7 text-muted">
        Any user can create an account with email and password. Roles are managed inside the account profile after login.
      </p>
      <div className="mt-8 flex gap-2 rounded-full bg-warm p-1">
        <button
          type="button"
          className={`flex-1 rounded-full px-4 py-2 text-sm ${mode === "signin" ? "bg-white shadow-soft" : ""}`}
          onClick={() => setMode("signin")}
        >
          Sign in
        </button>
        <button
          type="button"
          className={`flex-1 rounded-full px-4 py-2 text-sm ${mode === "signup" ? "bg-white shadow-soft" : ""}`}
          onClick={() => setMode("signup")}
        >
          Sign up
        </button>
      </div>
      <div className="mt-8 grid gap-4">
        {googleEnabled ? (
          <Button type="button" size="lg" onClick={() => signIn("google", { callbackUrl: "/explore" })}>
            Continue with Google
          </Button>
        ) : null}
        <form className="rounded-3xl border border-border p-4" onSubmit={handleCredentialsSubmit}>
          <div className="space-y-4">
            {mode === "signup" ? (
              <div className="space-y-2">
                <Label htmlFor="name">Full name</Label>
                <Input id="name" type="text" value={name} onChange={(event) => setName(event.target.value)} required />
              </div>
            ) : null}
            <div className="space-y-2">
              <Label htmlFor="email">Email address</Label>
              <Input id="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
            </div>
          </div>
          <Button type="submit" variant="secondary" className="mt-4 w-full" disabled={credentialsPending}>
            {credentialsPending
              ? mode === "signup"
                ? "Creating account..."
                : "Signing in..."
              : mode === "signup"
                ? "Create account"
                : "Sign in"}
          </Button>
        </form>
      </div>
    </Card>
  );
}
