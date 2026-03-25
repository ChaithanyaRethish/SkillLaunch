const authService = {
  login: async (credentials) => {
    return { success: true, user: null, credentials };
  },
  register: async (userData) => {
    return { success: true, user: userData };
  },
  logout: async () => {
    return { success: true };
  },
};

export default authService;
