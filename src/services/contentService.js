const contentService = {
  getResources: async () => {
    return [];
  },
  uploadResource: async (resource) => {
    return { success: true, resource };
  },
  getResourceById: async (id) => {
    return { id };
  },
};

export default contentService;
