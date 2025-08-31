import { useEffect, useState } from "react";
import FilterSidebar from "../components/FilterSidebar";
import JobCard from "../components/JobCard";
import { addEmail, getJobs, uploadresume } from "../api/job";

import { EmploymentType, Job, JobsResponse, WorkExperience } from "../types/enums";


export default function JobList({ filters, setFilters }: any) {

  console.log("Filters in JobList:", filters);// undefined
  const [jobs, setJobs] = useState<Job[]>([]);
  const [meta, setMeta] = useState<{ total: number; totalPages: number }>({
    total: 0,
    totalPages: 1,
  });
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [file, setFile] = useState<File | null>(null);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const jobsData = await getJobs(filters);
      setJobs(jobsData.data);
      setMeta({
        total: jobsData.total,
        totalPages: jobsData.totalPages,
      });

    } catch (err) {
      console.error("Failed to fetch jobs", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, [filters]);


  const handlePageChange = (newPage: number) => {
    setFilters((prev: any) => ({ ...prev, page: newPage }));
  };

  // Subscribe
  const handleSubscribe = async () => {
    if (!email) {
      setMessage("Please enter a valid email");
      return;
    }
    setLoading(true);
    setMessage("");

    try {
      const response = await addEmail(email);
      setMessage(response.message);
      setEmail("");
    } catch (error: any) {
      setMessage(error.response?.data?.error || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  // Resume upload
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      setMessage("Please select a file before uploading.");
      return;
    }
    const formData = new FormData();
    formData.append("resume", file);

    try {
      const res = await uploadresume(formData);
      setMessage(res.message);
    } catch (err: any) {
      setMessage(err.response?.data?.error?.message || "Something went wrong");
    }
  };
  console.log("Jobs data:", jobs);
  return (
    <div className="flex justify-center">
      <div className="w-[1440px] h-[1000px] pt-12 pr-16 pb-16 pl-16 grid grid-cols-12 gap-6 bg-white shadow">

        {/* Filters (Left Sidebar) */}
        <aside className="col-span-3 border-r pr-4">
          <FilterSidebar filters={filters} setFilters={setFilters} />
        </aside>

        {/* Job Cards */}
        <main className="col-span-6 overflow-y-auto">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold">
              {loading ? "Loading..." : `${jobs.length} Jobs`}
            </h1>
          </div>

          <div className="space-y-4">
            {!loading && jobs.map((job, i) => <JobCard
              key={i}
              {...{
                ...job,
              }}
            />)}
          </div>

          {/* Pagination */}
          <div className="flex justify-center mt-6 space-x-2">
            {Array.from({ length: meta.totalPages }, (_, i) => i + 1).map((num) => (
              <button
                key={num}
                onClick={() => handlePageChange(num)}
                className={`px-3 py-1 border rounded-md hover:bg-gray-100 ${filters.page === num ? "bg-blue-600 text-white" : ""
                  }`}
              >
                {num}
              </button>
            ))}
          </div>

        </main>

        {/* Right Sidebar */}
        <aside className="col-span-3 space-y-6 border-l pl-4">
          {/* Email subscribe */}
          <div className="p-4 border rounded-md">
            <h2 className="font-semibold mb-2">Email me for jobs</h2>
            <p className="text-sm text-gray-600 mb-2">
              Get new jobs delivered straight to your inbox.
            </p>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@mail.com"
              className="w-full p-2 border rounded mb-2"
            />
            <button
              onClick={handleSubscribe}
              disabled={loading}
              className="w-full bg-blue-600 text-white py-2 rounded disabled:opacity-50"
            >
              {loading ? "Subscribing..." : "Subscribe"}
            </button>
            {message && <p className="mt-2 text-sm text-gray-700">{message}</p>}
          </div>

          {/* Resume Upload */}
          <div className="p-4 border rounded-md">
            <h2 className="font-semibold mb-2">Get noticed faster</h2>
            <p className="text-sm text-gray-600 mb-2">
              Upload your resume and let companies find you.
            </p>
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              className="hidden"
              id="resumeInput"
              onChange={handleFileChange}
            />
            <label
              htmlFor="resumeInput"
              className="block w-full bg-gray-200 text-center py-2 rounded cursor-pointer mb-2"
            >
              {file ? file.name : "Choose File"}
            </label>
            <button
              onClick={handleUpload}
              className="w-full bg-gray-800 text-white py-2 rounded"
            >
              Upload your resume
            </button>
            {message && <p className="text-green-600 mt-2">{message}</p>}
          </div>
        </aside>
      </div>
    </div>
  );
}
