const simulateNetwork = (result, delay = 600) => new Promise((res) => setTimeout(() => res(result), delay));

const contentService = {
  getResources: async (ownerId) => {
    return simulateNetwork([]);
  },
  uploadResource: async (resource) => {
    const record = {
      ...resource,
      id: `res_${Date.now()}`,
      status: resource.submitForApproval ? 'Pending' : 'Draft',
    };
    return simulateNetwork({ success: true, resource: record });
  },
  getResourceById: async (id) => {
    return simulateNetwork({ id, title: 'Mock Resource' });
  },
};

export default contentService;
