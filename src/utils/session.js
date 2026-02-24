import { v4 as uuidv4 } from "uuid";

export const getOrCreateSessionId = () => {
  let sessionId = localStorage.getItem("sessionId");

  if (!sessionId) {
    sessionId = uuidv4();
    localStorage.setItem("sessionId", sessionId);
  }

  return sessionId;
};

export const createNewSession = () => {
  const newId = uuidv4();
  localStorage.setItem("sessionId", newId);
  return newId;
};