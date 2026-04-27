// src/utils/constants.ts

// 🔗 API
export const API_BASE_URL = "http://localhost:8000/api/";

// 🔐 ROLES
export const ROLES = {
  STUDENT: "student",
  CEP: "cep",
} as const;

// 🧭 ROUTES
export const ROUTES = {
  LOGIN: "/",
  VOTE: "/vote",
  RESULTS: "/results",

  ADMIN_DASHBOARD: "/admin",
  ADMIN_CANDIDATES: "/admin/candidates",
  ADMIN_ELECTIONS: "/admin/elections",
};

// 🔑 STORAGE KEYS
export const STORAGE_KEYS = {
  TOKEN: "token",
  USER: "user",
};

// ⚠️ MESSAGES
export const MESSAGES = {
  LOGIN_FAILED: "Identifiants incorrects",
  VOTE_SUCCESS: "Vote enregistré avec succès",
  ALREADY_VOTED: "Vous avez déjà voté",
};