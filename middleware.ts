import { type NextRequest, NextResponse } from "next/server"
import { createServerClient } from "@supabase/ssr"

export async function middleware(request: NextRequest) {
    const response = NextResponse.next()

    // Only protect /admin routes (but allow /admin/login)
    const isAdminRoute = request.nextUrl.pathname.startsWith("/admin")
    const isLoginPage = request.nextUrl.pathname === "/admin/login"

    if (isAdminRoute && !isLoginPage) {
        const supabase = createServerClient(
            process.env.NEXT_PUBLIC_SUPABASE_URL!,
            process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
            {
                cookies: {
                    get(name: string) {
                        return request.cookies.get(name)?.value
                    },
                    set(name: string, value: string, options: Record<string, unknown>) {
                        response.cookies.set({ name, value, ...options })
                    },
                    remove(name: string, options: Record<string, unknown>) {
                        response.cookies.set({ name, value: "", ...options })
                    },
                },
            }
        )

        const {
            data: { user },
        } = await supabase.auth.getUser()

        if (!user) {
            const loginUrl = new URL("/admin/login", request.url)
            loginUrl.searchParams.set("redirectedFrom", request.nextUrl.pathname)
            return NextResponse.redirect(loginUrl)
        }
    }

    return response
}

export const config = {
    matcher: ["/admin/:path*"],
}
