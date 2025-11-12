export const API_ENDPOINTS = {
  // Auth endpoints
  AUTH: {
    LOGIN: "/auth/login",
    REGISTER: "/auth/register",
    LOGOUT: "/auth/logout",
    REFRESH_TOKEN: "/auth/refresh",
    FORGOT_PASSWORD: "/auth/forgot-password",
    RESET_PASSWORD: "/auth/reset-password",
  },

  //Collaborator endpoints
  COLLABORATORS: {
    BASE: "/collaborators",
  },

  // Order endpoints
  ORDERS: {
    BASE: "/orders",
    BY_ID: (id: string) => `/orders/${id}`,
    USER_ORDERS: "/orders/user",
    STATUS: (id: string) => `/orders/${id}/status`,
  },
} as const;
