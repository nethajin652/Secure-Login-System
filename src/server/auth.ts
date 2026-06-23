import { createServerFn } from '@tanstack/start'
import { createServerSupabaseClient } from '../lib/supabase/server'
import { z } from 'zod'
import { redirect } from '@tanstack/react-router'

export const authSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one number"),
})

export const login = createServerFn({ method: 'POST' })
  .validator((data: unknown) => authSchema.parse(data))
  .handler(async ({ data }) => {
    const supabase = createServerSupabaseClient()
    const { error } = await supabase.auth.signInWithPassword({
      email: data.email,
      password: data.password,
    })
    
    if (error) {
      throw new Error(error.message)
    }
    
    throw redirect({ to: '/dashboard' })
  })

export const signup = createServerFn({ method: 'POST' })
  .validator((data: unknown) => authSchema.parse(data))
  .handler(async ({ data }) => {
    const supabase = createServerSupabaseClient()
    const { error } = await supabase.auth.signUp({
      email: data.email,
      password: data.password,
    })
    
    if (error) {
      throw new Error(error.message)
    }
    
    throw redirect({ to: '/dashboard' })
  })

export const logout = createServerFn({ method: 'POST' })
  .handler(async () => {
    const supabase = createServerSupabaseClient()
    await supabase.auth.signOut()
    throw redirect({ to: '/auth' })
  })

export const googleOAuth = createServerFn({ method: 'POST' })
  .handler(async () => {
    const supabase = createServerSupabaseClient()
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: process.env.VITE_APP_URL ? `${process.env.VITE_APP_URL}/auth/callback` : 'http://localhost:3000/auth/callback',
      },
    })
    
    if (error) {
      throw new Error(error.message)
    }
    
    if (data.url) {
      throw redirect({ href: data.url })
    }
  })
