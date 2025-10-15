
import { create } from "zustand"
import { persist, createJSONStorage } from "zustand/middleware"
import { AuthResult } from "../dto/common"

type AuthStoreType = {
  auth?: AuthResult
  setAuth: (auth?: AuthResult) => void
  clearAuth: () => void
}

export const authStore = create(
  persist<AuthStoreType>(
    (set) => ({
      auth: undefined,
      setAuth: (auth) => set({ auth }),
      clearAuth: () => set({ auth: undefined }),
    }),
    {
      name: "com.talent.donationcenter.auth", 
      storage: createJSONStorage(() => localStorage),
    }
  )
)

export function userEmail(): string {
  const { auth } = authStore.getState()

  if (!auth) {
    throw new Error("You need to login first.")
  }

  return auth.email
}

export function userRole(): string | undefined {
  return authStore.getState().auth?.role
}
