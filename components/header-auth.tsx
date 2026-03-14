"use client";

import Link from "next/link";
import { signOut } from "next-auth/react";
import type { Session } from "next-auth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

export function HeaderAuth({ session }: { session: Session | null }) {
  if (!session?.user) {
    return (
      <Button asChild variant="secondary">
        <Link href="/login">Login</Link>
      </Button>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <div className="hidden text-right sm:block">
        <p className="text-sm font-medium">{session.user.name}</p>
        <p className="text-xs text-muted">{session.user.roles.join(", ")}</p>
      </div>
      <Avatar>
        <AvatarImage src={session.user.image ?? ""} alt={session.user.name} />
        <AvatarFallback>{session.user.name.slice(0, 1)}</AvatarFallback>
      </Avatar>
      <Button variant="secondary" onClick={() => signOut({ callbackUrl: "/" })}>
        Sign out
      </Button>
    </div>
  );
}
