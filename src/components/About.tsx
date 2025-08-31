import { useState } from "react";

export default function About({filters, setFilters}: any) {
   const [searchInputs, setSearchInputs] = useState({
    jobTitle: "",
    location: "",
  });

   const handleSearch = () => {
    setFilters((prev: any) => ({
      ...prev,
      jobTitle: searchInputs.jobTitle,
      location: searchInputs.location,
    }));
  };

 return (
    <section className="bg-gray-50 py-16 px-6 text-center relative">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900">
          Find your <span className="text-blue-600">new job</span> today
        </h1>
        <p className="mt-4 text-gray-600">
          Thousands of jobs in the computer, engineering and technology sectors are waiting for you.
        </p>

        {/* Search Box */}
        <div className="mt-8 flex flex-col sm:flex-row items-center bg-white shadow-lg rounded-lg overflow-hidden">
          <div className="flex items-center px-4 py-3 flex-1">
            <span className="text-gray-400 mr-2">🔍</span>
            <input
              type="text"
              placeholder="What position are you looking for?"
              className="w-full outline-none"
              value={searchInputs.jobTitle}
              onChange={(e) =>
                setSearchInputs({ ...searchInputs, jobTitle: e.target.value })
              }
            />
          </div>
          <div className="flex items-center px-4 py-3 border-t sm:border-t-0 sm:border-l flex-1">
            <span className="text-gray-400 mr-2">📍</span>
            <input
              type="text"
              placeholder="Location"
              className="w-full outline-none"
              value={searchInputs.location}
              onChange={(e) =>
                setSearchInputs({ ...searchInputs, location: e.target.value })
              }
            />
          </div>
          <button
            onClick={handleSearch}
            className="bg-blue-600 text-white px-6 py-3 hover:bg-blue-700 transition"
          >
            Search job
          </button>
        </div>
      </div>
    </section>
  );
};

