import axios from "axios";
import { JobsResponse } from "../types/enums";

const api = axios.create({
  baseURL: "http://localhost:4000/api/v1", 
});

export const getJobs = async (filters?: {
  page?: number;
  limit?: number;
  employmentType?: string;
  workExperience?: string; 
  jobTitle?: string;
  location?: string;
}): Promise<JobsResponse> => {
  const { data } = await api.get("/jobs/list", {
    params: filters,
  });

//  console.log("Jobs Response ===>", data);

  return data.data; 
};


export const addEmail = async(email: string): Promise<{message: string}> => {
  const response = await api.post("/subscribedUsers/subscribe", { email });
  return response.data;
}

export const uploadresume = async(formData:FormData): Promise<{message: string}> => {

  const response = await api.post("/actions/upload-resume", formData,  {
        headers: { "Content-Type": "multipart/form-data" },
      });
  return response.data;
}


