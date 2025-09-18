import { getServerSession } from "next-auth/next";
import { authOptions } from "../api/auth/[...nextauth]/route";

export default async function TrackerPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    return <p>Please login first.</p>;
  }

  return <p>Welcome, {session.user.name}</p>;
}
