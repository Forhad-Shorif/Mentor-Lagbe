import { createAuthClient } from "better-auth/react"
import { inferAdditionalFields } from "better-auth/client/plugins"
import type { auth } from "@/lib/auth"

const appUrl = process.env.NEXT_PUBLIC_APP_URL as string

export const authClient = createAuthClient({
  baseURL: appUrl,
  plugins: [inferAdditionalFields<typeof auth>()],
})
