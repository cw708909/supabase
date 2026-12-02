// Signing in and out, now with real accounts in Supabase.
import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from './supabase.js'

// undefined = still checking, null = signed out, object = signed in
const UserContext = createContext(undefined)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(undefined)

  useEffect(() => {
    let active = true

    supabase.auth
      .getSession()
      .then(({ data }) => {
        if (active) setUser(data.session?.user ?? null)
      })

    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => {
      active = false
      data.subscription.unsubscribe()
    }
  }, [])

  return <UserContext.Provider value={user}>{children}</UserContext.Provider>
}

export function useUser() {
  return useContext(UserContext)
}

export async function signUp(email, password) {
  const { data, error } = await supabase.auth.signUp({ email, password })
  if (error) throw error
  return data.user
}

export async function signIn(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) throw error
  return data.user
}

export async function signOut() {
  const { error } = await supabase.auth.signOut()
  if (error) throw error
}

// Turn Supabase's error messages into short everyday sentences.
export function friendlyAuthError(error) {
  const message = error?.message ?? ''

  if (/invalid login credentials/i.test(message)) {
    return "That email and password don't match. Check them and try again."
  }
  if (/already registered|already exists/i.test(message)) {
    return 'An account with that email already exists. Try signing in instead.'
  }
  if (/password should be at least/i.test(message)) {
    return 'Please use a password with at least 6 characters.'
  }
  if (/unable to validate email|invalid email/i.test(message)) {
    return 'That email address does not look right. Check it and try again.'
  }
  if (/confirm|confirming|rate limit/i.test(message)) {
    return 'We could not finish setting up the account. If this keeps happening, ask your project owner to turn off email confirmation.'
  }
  return message || 'Something went wrong. Please try again.'
}
