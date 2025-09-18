import { OAuth2Client } from "google-auth-library";
import { generateToken } from "@/lib/auth";

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

export async function POST(req) {
  try {
    const { token } = await req.json(); // Google ID token from frontend

    // Verify Google token
    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();

    // Mock user object (replace with DB lookup/creation)
    const user = {
      _id: payload.sub, // Google unique user ID
      email: payload.email,
      role: "user",     // default role
    };

    // Generate your app’s JWT
    const jwtToken = generateToken(user);

    return new Response(JSON.stringify({ token: jwtToken }), { status: 200 });
  } catch (err) {
    console.error("Google login failed:", err);
    return new Response(JSON.stringify({ error: "Google login failed" }), { status: 401 });
  }
}
