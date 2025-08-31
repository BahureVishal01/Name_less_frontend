export enum EmploymentType {
  FULL_TIME = "Full-time",
  TEMPORARY = "Temporary",
  PART_TIME = "Part-time",
}

export enum WorkExperience {
  ANY = "Any Experience",
  INTERNSHIP = "Internship",
  REMOTE = "Remote",
}

export type Job = {
  id: number;
  jobTitle: string;      
  companyName: string;     
  location: string;       
  jobType: string;  
  postedAt: string;    
  companyLogo?: string;   
  description?: string;   
  isNew?: boolean;  
  salaryType?: string;     
};

export type JobsResponse = {
  data: Job[];
  total: number;
  page: number;
  totalPages: number;
};