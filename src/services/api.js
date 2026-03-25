const api = {
  get: async (endpoint) => {
    return { endpoint, method: "GET" };
  },
  post: async (endpoint, payload) => {
    return { endpoint, payload, method: "POST" };
  },
};

export default api;
