import { createAuthClient } from "better-auth/react";

const authClient = createAuthClient({
  /** The base URL of the server (optional if you're using the same domain) */
  baseURL: import.meta.env.VITE_BACKEND_DOMAIN,
});

export const {
  signIn,
  signUp,
  resetPassword,
  signOut,
  useSession,
  getSession,
  changePassword,
  requestPasswordReset,
} = authClient;
