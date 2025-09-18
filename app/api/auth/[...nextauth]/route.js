// app/api/auth/[...nextauth]/route.js
import NextAuth from "next-auth"
import GoogleProvider from "next-auth/providers/google"

const handler = NextAuth({
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  ],

  pages: {
    signIn: "/auth/login",
  },

  callbacks: {
    async redirect({ url, baseUrl }) {
      return "/tracker" // 👈 change this to your desired page
    },
  },
})

// App Router requires named exports for each method
export { handler as GET, handler as POST }
