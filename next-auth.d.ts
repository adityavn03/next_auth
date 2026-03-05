import NextAuth from "next-auth";

declare module "next-auth" {
  interface Session {
    user?: {
      name?: string | null;
      email?: string | null;
      image?: string | null;
      expiresdate?: string;
      state?:string;
    };
  }

  interface User {
    id: string;
    name: string;
    email: string;
    image?: string;
    expiresdate?:string;
  }
}
