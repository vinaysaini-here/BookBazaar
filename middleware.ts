export { default } from "next-auth/middleware";

export const config = {
  matcher: ["/seller/:path*", "/admin/:path*", "/orders/:path*", "/checkout"]
};
