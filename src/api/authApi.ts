import api from "./axios";

export const login = (data: any) =>
  api.post("/login/", data);