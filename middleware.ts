import { auth } from "@/lib/auth"

export default auth((req) => {
  const isAuth = !!req.auth
  const isDashboard = req.nextUrl.pathname.startsWith("/dashboard")

  if (!isAuth && isDashboard) {
    return Response.redirect(new URL("/login", req.url))
  }
})
