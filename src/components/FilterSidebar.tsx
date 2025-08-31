import { EmploymentType, WorkExperience } from "../types/enums";

type Props = {
  filters: any;
  setFilters: (f: any) => void;
};
const datePostedOptions = [
  { label: "All time", value: 0 },
  { label: "Last 24 hours", value: 1 },
  { label: "Last 3 days", value: 3 },
  { label: "Last 7 days", value: 7 },
];

const salaryOptions = [
  { label: "Any", value: 0 },
  { label: "> 30000", value: 30000 },
  { label: "> 50000", value: 50000 },
  { label: "> 80000", value: 80000 },
  { label: "> 100000", value: 100000 },
];
export default function FilterSidebar({ filters, setFilters }: Props) {
  return (
    <aside className="w-64 p-4 border-r space-y-6">
      {/* Location */}
      <div>
        <h3 className="font-bold mb-2">Location</h3>
        {["Near me", "Remote job", "Exact location", "Within 15 km", "Within 30 km", "Within 50 km"].map((loc) => (
          <label key={loc} className="block">
            <input
              type="radio"
              checked={filters.location === loc}
              onChange={() => setFilters({ ...filters, location: loc })} className="mr-3"
            />
            {loc}
          </label>
        ))}
      </div>

      {/* Work Experience */}
      <div>
        <h3 className="font-bold mb-2">Work experience</h3>
        {Object.values(WorkExperience).map((exp) => (
          <label key={exp} className="block">
            <input
              type="radio"
              checked={filters.workExperience === exp}
              onChange={() => setFilters({ ...filters, workExperience: exp })} className="mr-3"
            />
            {exp}
          </label>
        ))}
      </div>

      {/* Employment Type */}
      <div>
        <h3 className="font-bold mb-2">Type of employment</h3>
        {Object.values(EmploymentType).map((type) => (
          <label key={type} className="flex items-center mb-2 cursor-pointer">
            <input
              type="radio"
              checked={filters.employmentType === type}
              onChange={() => setFilters({ ...filters, employmentType: type }) } className="mr-3"
            />
            {type}
          </label>
        ))}
      </div>

      {/* Salary */}
      <div>
        <h3 className="font-bold mb-2">Salary</h3>
        <div className="flex space-x-2">
          {["Hourly", "Monthly", "Yearly"].map((type) => (
            <button
              key={type}
              onClick={() => setFilters({ ...filters, salaryType: type })}
              className={`px-2 py-1 rounded-md border 
              ${filters.salaryType === type
                  ? "bg-blue-500 text-white border-blue-500"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
                }`}
            >
              {type}
            </button>
          ))}
        </div>

        {salaryOptions.map((opt) => (
          <label key={opt.value} className="block">
            <input
              type="radio"
              checked={filters.salary === opt.value}
              onChange={() => setFilters({ ...filters, salary: opt.value })} className="mr-3"
            />
            {opt.label}
          </label>
        ))}
      </div>

      {/* Date Posted */}
      <div>
        <h3 className="font-bold mb-2 mt-4">Date Posted</h3>
        {datePostedOptions.map((opt) => (
          <label key={opt.value} className="block">
            <input
              type="radio"
              checked={filters.datePosted === opt.value}
              onChange={() => setFilters({ ...filters, datePosted: opt.value })} className="mr-3"
            />
            {opt.label}
          </label>
        ))}
      </div>
    </aside>
  );
}