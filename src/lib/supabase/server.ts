import { createServerClient } from '@supabase/ssr'
import { getCookie, setCookie, getCookies } from '@tanstack/start/server'

export function createServerSupabaseClient() {
  return createServerClient(
    process.env.VITE_SUPABASE_URL!,
    process.env.VITE_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          const cookies = getCookies()
          return Object.keys(cookies).map((name) => ({
            name,
            value: cookies[name]
          }))
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            setCookie(name, value, options)
          })
        }
      }
    }
  )
}
