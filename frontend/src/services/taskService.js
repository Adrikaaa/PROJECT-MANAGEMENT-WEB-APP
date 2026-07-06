import API from "./api";

const taskService = {
  getTasks: async (projectId) => {
    const res = await API.get(`/tasks/${projectId}`);
    return res.data.data;
  },

  getTaskById: async (projectId, taskId) => {
    const res = await API.get(`/tasks/${projectId}/t/${taskId}`);
    return res.data.data;
  },

  createTask: async (projectId, { title, description, assignedTo, status }) => {
    const res = await API.post(`/tasks/${projectId}`, {
      title,
      description,
      assignedTo,
      status,
    });
    return res.data.data;
  },

  updateTask: async (projectId, taskId, { title, description, assignedTo, status }) => {
    const res = await API.put(`/tasks/${projectId}/t/${taskId}`, {
      title,
      description,
      assignedTo,
      status,
    });
    return res.data.data;
  },

  deleteTask: async (projectId, taskId) => {
    const res = await API.delete(`/tasks/${projectId}/t/${taskId}`);
    return res.data.data;
  },

  createSubtask: async (projectId, taskId, title) => {
    const res = await API.post(`/tasks/${projectId}/t/${taskId}/subtasks`, { title });
    return res.data.data;
  },

  updateSubtask: async (projectId, subTaskId, { title, isCompleted }) => {
    const res = await API.put(`/tasks/${projectId}/st/${subTaskId}`, {
      title,
      isCompleted,
    });
    return res.data.data;
  },

  deleteSubtask: async (projectId, subTaskId) => {
    const res = await API.delete(`/tasks/${projectId}/st/${subTaskId}`);
    return res.data.data;
  },
};

export default taskService;
