import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { z } from 'zod';

// User types
export type UserRole = 'admin' | 'doctor' | 'staff';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  image?: string;
}

// Mock users database (replace with real database in production)
const users: (User & { password: string })[] = [
  {
    id: '1',
    email: 'admin@medicare.co.id',
    name: 'Admin MediCare',
    password: 'admin123', // In production, use hashed passwords
    role: 'admin',
  },
  {
    id: '2',
    email: 'doctor@medicare.co.id',
    name: 'Dr. Sarah Wijaya',
    password: 'doctor123',
    role: 'doctor',
  },
  {
    id: '3',
    email: 'staff@medicare.co.id',
    name: 'Staff Reception',
    password: 'staff123',
    role: 'staff',
  },
];

const credentialsSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Credentials({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        const parsed = credentialsSchema.safeParse(credentials);
        
        if (!parsed.success) {
          return null;
        }

        const { email, password } = parsed.data;
        
        // Find user in mock database
        const user = users.find(
          (u) => u.email === email && u.password === password
        );

        if (!user) {
          return null;
        }

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
          image: user.image,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id ?? '';
        token.role = (user as User).role;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as UserRole;
      }
      return session;
    },
  },
  pages: {
    signIn: '/login',
    error: '/login',
  },
  session: {
    strategy: 'jwt',
    maxAge: 24 * 60 * 60, // 24 hours
  },
  secret: process.env.AUTH_SECRET || 'development-secret-key-please-change-in-production',
  trustHost: true,
  debug: process.env.NODE_ENV === 'development',
});

// Extend next-auth types
declare module 'next-auth' {
  interface Session {
    user: User;
  }
  
  interface User {
    role: UserRole;
  }
}

declare module '@auth/core/jwt' {
  interface JWT {
    id: string;
    role: UserRole;
  }
}
