import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const handler = NextAuth({
   
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  adapter: PrismaAdapter(prisma),
  secret: process.env.NEXTAUTH_SECRET,

  // 🔍 Enable logging
  debug: true,

  callbacks: {
    async signIn({ user, account, profile }) {
      console.log('✅ Google SignIn Callback', { user, account, profile });
      return true;
    },
    async session({ session, token, user }) {
      console.log('📦 Session Callback', { session, token, user });
      return session;
    },
    async jwt({ token, user, account }) {
      console.log('🪙 JWT Callback', { token, user, account });
      return token;
    }
  }
});

export { handler as GET, handler as POST };
