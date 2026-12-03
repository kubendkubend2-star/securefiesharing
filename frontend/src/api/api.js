import axios from "axios";

export const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Attach JWT token automatically on every request if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ==================== Auth APIs ====================
export const registerRequest = async (payload) => {
  const { data } = await api.post("/auth/register", payload);
  return data;
};

export const loginRequest = async (payload) => {
  const { data } = await api.post("/auth/login", payload);
  return data;
};

export const getProfileRequest = async () => {
  const { data } = await api.get("/auth/profile");
  return data;
};

// ==================== File APIs ====================
export const uploadFileRequest = async (file, onProgress) => {
  const formData = new FormData();
  formData.append("file", file);

  const { data } = await api.post("/files/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
    onUploadProgress: (progressEvent) => {
      if (onProgress && progressEvent.total) {
        const percent = Math.round(
          (progressEvent.loaded * 100) / progressEvent.total
        );
        onProgress(percent);
      }
    },
  });

  return data;
};

export const getFilesRequest = async () => {
  const { data } = await api.get("/files");
  return data;
};

export const downloadFileRequest = async (fileId, fileName) => {
  const response = await api.get(`/files/${fileId}/download`, {
    responseType: "blob",
  });

  const blobUrl = window.URL.createObjectURL(new Blob([response.data]));
  const link = document.createElement("a");
  link.href = blobUrl;
  link.setAttribute("download", fileName);
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(blobUrl);
};

export const deleteFileRequest = async (fileId) => {
  const { data } = await api.delete(`/files/${fileId}`);
  return data;
};

export const shareFileRequest = async (fileId) => {
  const { data } = await api.post(`/files/${fileId}/share`);
  return data;
};

// ==================== Public Share APIs ====================
export const getSharedFileRequest = async (token) => {
  const { data } = await api.get(`/share/${token}`);
  return data;
};

export const getSharedFileDownloadUrl = (token) => {
  return `${API_BASE_URL}/share/${token}?download=true`;
};

export default api;
