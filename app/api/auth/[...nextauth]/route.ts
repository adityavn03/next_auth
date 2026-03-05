import NextAuth, { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        username: { label: "Username", type: "text", placeholder: "jsmith" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.username || !credentials?.password) {
          return null;
        }
        const user = await prisma.user.findUnique({
          where: { username: credentials.username },
        });
        console.log(user)
        console.log("------------------------------------>");

        if (!user) {
          console.log("signup")
          const hashedPassword = await bcrypt.hash(credentials.password, 10);
          const newUser = await prisma.user.create({
            data: {
              username: credentials.username,
              password: hashedPassword,
            },
          });
          return {
            id: newUser.id.toString(),
            name: newUser.username,
          };
        }
        console.log("------------------------------------_"+user.password)
        const isValid = await bcrypt.compare(credentials.password, user.password);
        console.log(isValid+"signin")
        if (!isValid) {
          return null;
        }

        return {
          id: user.id.toString(),
          name: user.username,
        };
      },
    }),

    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
      httpOptions:{
        timeout:100000
      }
      
    }),
  ],


  session: {
    strategy: "jwt",
    maxAge: 1 * 60, 
    updateAge: 10 * 60, 
  },

  jwt: {
    maxAge: 60 * 60,
  },

  callbacks: {
    
    async jwt({ token, account }) {
      if (account) {
        token.expiresAt = account.expires_at;
        token.idToken = account.id_token;
      }
      console.log(account)
      return token;
    },

    async session({ session, token }) {
      if (session.user) {
        session.user.expiresdate = token.expiresAt as string;
        session.user.state = token.idToken as string;
      }
      return session;
    },
  },

  secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
