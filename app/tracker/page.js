import { getServerSession } from "next-auth/next";
import { authOptions } from "../api/auth/[...nextauth]/route";

export default async function TrackerPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    return <p>Please sign in to access tracker</p>;
  }

  return <div>Welcome {session.user.email}, this is your tracker page</div>;
}
