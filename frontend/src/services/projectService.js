import API from "./api";

const projectService = {
  getProjects: async () => {
    const res = await API.get("/projects");
    return res.data.data;
  },

  getProjectById: async (projectId) => {
    const res = await API.get(`/projects/${projectId}`);
    return res.data.data;
  },

  createProject: async (name, description) => {
    const res = await API.post("/projects", { name, description });
    return res.data.data;
  },

  updateProject: async (projectId, name, description) => {
    const res = await API.put(`/projects/${projectId}`, { name, description });
    return res.data.data;
  },

  deleteProject: async (projectId) => {
    const res = await API.delete(`/projects/${projectId}`);
    return res.data.data;
  },

  getMembers: async (projectId) => {
    const res = await API.get(`/projects/${projectId}/members`);
    return res.data.data;
  },

  addMember: async (projectId, email, role) => {
    const res = await API.post(`/projects/${projectId}/members`, { email, role });
    return res.data.data;
  },

  updateMemberRole: async (projectId, userId, newRole) => {
    const res = await API.put(`/projects/${projectId}/members/${userId}`, { newRole });
    return res.data.data;
  },

  deleteMember: async (projectId, userId) => {
    const res = await API.delete(`/projects/${projectId}/members/${userId}`);
    return res.data.data;
  },
};

export default projectService;
