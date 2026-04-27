import api from "./axios";

export const vote = (data: any) =>
  api.post("/vote/", data);

export const getResults = () =>
  api.get("/results/");