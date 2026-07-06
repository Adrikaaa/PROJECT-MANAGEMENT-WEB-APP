import API from "./api";

const noteService = {
  getNotes: async (projectId) => {
    const res = await API.get(`/notes/${projectId}`);
    return res.data.data;
  },

  getNoteById: async (projectId, noteId) => {
    const res = await API.get(`/notes/${projectId}/n/${noteId}`);
    return res.data.data;
  },

  createNote: async (projectId, content) => {
    const res = await API.post(`/notes/${projectId}`, { content });
    return res.data.data;
  },

  updateNote: async (projectId, noteId, content) => {
    const res = await API.put(`/notes/${projectId}/n/${noteId}`, { content });
    return res.data.data;
  },

  deleteNote: async (projectId, noteId) => {
    const res = await API.delete(`/notes/${projectId}/n/${noteId}`);
    return res.data.data;
  },
};

export default noteService;
