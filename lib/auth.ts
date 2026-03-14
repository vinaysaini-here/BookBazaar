import type { DefaultSession, NextAuthOptions } from "next-auth";
import { getServerSession } from "next-auth";
import { MongoDBAdapter } from "@next-auth/mongodb-adapter";
import CredentialsProvider from "next-auth/providers/credentials";
import EmailProvider from "next-auth/providers/email";
import GoogleProvider from "next-auth/providers/google";
import bcrypt from "bcryptjs";
import clientPromise from "@/lib/mongodb";
import { connectToDatabase } from "@/database/mongoose";
import { SellerProfile, User } from "@/models";
import { env } from "@/lib/env";
import { authCredentialsSchema } from "@/lib/validations";
import type { SessionUser, UserRole } from "@/types";

declare module "next-auth" {
  interface Session {
    user: DefaultSession["user"] & SessionUser;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id?: string;
    roles?: UserRole[];
    sellerProfileId?: string | null;
  }
}

async function syncUser({
  email,
  name,
  image
}: {
  email?: string | null;
  name?: string | null;
  image?: string | null;
}) {
  if (!email) {
    return null;
  }

  const fallbackName = name?.trim() || email.split("@")[0];

  await connectToDatabase();
  const existing = await User.findOne({ email }).populate("sellerProfile");

  if (existing) {
    existing.name = existing.name || fallbackName;
    existing.image = image ?? existing.image;
    await existing.save();
    return existing;
  }

  const created = await User.create({
    email,
    name: fallbackName,
    image,
    roles: ["buyer"]
  });

  return created;
}

export const authOptions: NextAuthOptions = {
  adapter: MongoDBAdapter(clientPromise),
  session: {
    strategy: "jwt"
  },
  providers: [
    ...(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET
      ? [
          GoogleProvider({
            clientId: env.GOOGLE_CLIENT_ID,
            clientSecret: env.GOOGLE_CLIENT_SECRET
          })
        ]
      : []),
    CredentialsProvider({
      id: "credentials",
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        const parsed = authCredentialsSchema.safeParse(credentials);

        if (!parsed.success) {
          return null;
        }

        await connectToDatabase();
        const user = await User.findOne({ email: parsed.data.email });

        if (!user?.passwordHash) {
          return null;
        }

        const valid = await bcrypt.compare(parsed.data.password, user.passwordHash);

        if (!valid) {
          return null;
        }

        return {
          id: user._id.toString(),
          email: user.email,
          name: user.name,
          image: user.image
        };
      }
    }),
    ...(env.EMAIL_SERVER_HOST &&
    env.EMAIL_SERVER_USER &&
    env.EMAIL_SERVER_PASSWORD &&
    env.EMAIL_FROM
      ? [
          EmailProvider({
            normalizeIdentifier(identifier) {
              return identifier.trim().toLowerCase();
            },
            server: {
              host: env.EMAIL_SERVER_HOST,
              port: Number(env.EMAIL_SERVER_PORT ?? 587),
              auth: {
                user: env.EMAIL_SERVER_USER,
                pass: env.EMAIL_SERVER_PASSWORD
              }
            },
            from: env.EMAIL_FROM
          })
        ]
      : [])
  ],
  pages: {
    signIn: "/login"
  },
  callbacks: {
    async signIn({ user, email, account }) {
      if (email?.verificationRequest) {
        return true;
      }

      if (account?.provider === "credentials") {
        return true;
      }

      const synced = await syncUser(user);
      return Boolean(synced);
    },
    async jwt({ token, user }) {
      const email = user?.email ?? token.email;

      if (!email) {
        return token;
      }

      await connectToDatabase();
      const dbUser = await User.findOne({ email }).populate("sellerProfile");

      if (dbUser) {
        token.id = dbUser._id.toString();
        token.roles = dbUser.roles;
        token.sellerProfileId = dbUser.sellerProfile?._id?.toString() ?? null;
      }

      return token;
    },
    async session({ session, token }) {
      if (session.user && token.id && token.roles) {
        session.user.id = token.id;
        session.user.roles = token.roles;
        session.user.sellerProfileId = token.sellerProfileId ?? null;
      }

      if (session.user && !session.user.roles) {
        session.user.roles = ["buyer"];
      }

      return session;
    }
  }
};

export function auth() {
  return getServerSession(authOptions);
}

export async function requireAuth() {
  const session = await auth();

  if (!session?.user?.id) {
    throw new Error("Unauthorized");
  }

  return session;
}

export async function requireSeller() {
  const session = await requireAuth();

  if (!session.user.roles.some((role) => role === "seller" || role === "both" || role === "admin")) {
    throw new Error("Seller access required");
  }

  const sellerProfile = session.user.sellerProfileId
    ? await SellerProfile.findById(session.user.sellerProfileId)
    : null;

  return { session, sellerProfile };
}

export async function requireAdmin() {
  const session = await requireAuth();

  if (!session.user.roles.includes("admin")) {
    throw new Error("Admin access required");
  }

  return session;
}
