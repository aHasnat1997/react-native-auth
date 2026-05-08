import encreq from "../utils/encreq";
import { API_URL } from "./constants";

/**
 * POST /auth
 * Authenticate via third-party provider (Google / Apple / Azure).
 * Handles login for existing users and registration for verified temp users.
 */
export const authWithProvider = (payload) =>
  encreq.post(`${API_URL}/auth`, payload).then((res) => res.data);
