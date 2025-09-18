'use client'
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

export default function RoleGuard({ children, allowedRoles }) {
  const { status, data: session } = useSession()
  const router = useRouter()

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/login")
    }
    if (status === "authenticated" && allowedRoles && !allowedRoles.includes(session.user.role)) {
      router.push("/auth/login") // or /403 page
    }
  }, [status, session, allowedRoles, router])

  if (status === "loading") {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p>Loading...</p>
      </div>
    )
  }

  return children
}
