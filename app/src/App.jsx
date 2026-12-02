import { Navigate, Route, Routes } from 'react-router-dom'
import { useUser } from './lib/auth.jsx'
import TodosPage from './pages/TodosPage.jsx'
import SignInPage from './pages/SignInPage.jsx'
import SignUpPage from './pages/SignUpPage.jsx'

// Shown for the moment it takes to check whether someone is signed in.
function Checking() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100">
      <p className="text-slate-500">One moment…</p>
    </main>
  )
}

// The todo list is only for signed-in people.
function SignedInOnly({ children }) {
  const user = useUser()
  if (user === undefined) return <Checking />
  if (!user) return <Navigate to="/signin" replace />
  return children
}

// Sign in / create account are only for people who aren't signed in yet.
function SignedOutOnly({ children }) {
  const user = useUser()
  if (user === undefined) return <Checking />
  if (user) return <Navigate to="/" replace />
  return children
}

// One page per address:
//   /          the todo list (signed in)
//   /signin    sign in
//   /signup    create an account
export default function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <SignedInOnly>
            <TodosPage />
          </SignedInOnly>
        }
      />
      <Route
        path="/signin"
        element={
          <SignedOutOnly>
            <SignInPage />
          </SignedOutOnly>
        }
      />
      <Route
        path="/signup"
        element={
          <SignedOutOnly>
            <SignUpPage />
          </SignedOutOnly>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
