import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:4000/api",
});

export const sendMessage = async (sessionId, message) => {
  const response = await API.post("/chat", {
    sessionId,
    message,
  });

  return response.data;
};

export const fetchConversation = async (sessionId) => {
  const response = await API.get(`/conversations/${sessionId}`);
  return response.data;
};