import type { Metadata } from "next";
import { AuthCard } from "@/components/auth-card";
import { env } from "@/lib/env";

export const metadata: Metadata = {
  title: "Login"
};

export default function LoginPage() {
  const googleEnabled = Boolean(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET);
  const emailEnabled = Boolean(
    env.EMAIL_SERVER_HOST &&
      env.EMAIL_SERVER_USER &&
      env.EMAIL_SERVER_PASSWORD &&
      env.EMAIL_FROM
  );

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-7xl items-center justify-center px-4 py-14 md:px-6">
      <AuthCard googleEnabled={googleEnabled} emailEnabled={emailEnabled} />
    </div>
  );
}
