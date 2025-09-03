import { MapPin, Briefcase, DollarSign, Calendar } from "lucide-react";

interface JobProps {
  id: number;
  jobTitle: string;
  companyName: string;
  location: string;
  salary?: string;
  jobType: string;
  postedAt: string;
  companyLogo?: string;
  descriptions?: string;
  isNew?: boolean;
}

export default function JobCard({
  id,
  jobTitle,
  companyName,
  location,
  salary,
  jobType,
  postedAt,
  companyLogo,
  descriptions,
  isNew,
}: JobProps) {
  return (
    <div className="flex gap-4 p-4 border rounded-xl mb-4 shadow-sm hover:shadow-md transition bg-white">
      {/* Logo */}

      {companyLogo && (
        <img
          src={`http://localhost:8080${companyLogo}`}
          alt={companyName}
          className="w-12 h-12 rounded-lg object-contain border"
        />
      )}

      {/* Content */}
      <div className="flex-1">
        {/* Company + Title */}
        <h2 className="text-lg font-semibold flex items-center gap-2">
          {jobTitle}
          {isNew && (
            <span className="bg-blue-100 text-blue-700 text-xs px-2 py-0.5 rounded-full">
              New
            </span>
          )}
        </h2>
        <p className="text-gray-600 text-sm">{companyName}</p>

        {/* Meta */}
        <div className="flex flex-wrap gap-4 text-sm text-gray-600 mt-1">
          <span className="flex items-center gap-1">
            <MapPin size={14} /> {location}
          </span>
          <span className="flex items-center gap-1">
            <Briefcase size={14} /> {jobType}
          </span>
          <span className="flex items-center gap-1">
            <DollarSign size={14} /> {salary}
          </span>
          <span className="flex items-center gap-1">
            <Calendar size={14} /> {postedAt}
          </span>
        </div>

        {/* Description */}
        {descriptions && (
          <p className="text-gray-500 text-sm mt-2 line-clamp-2">{descriptions}</p>
        )}
      </div>
    </div>
  );
}
