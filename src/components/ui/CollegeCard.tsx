"use client";

import { useRouter } from "next/navigation";
// Make sure this relative path matches your setup (we used "../../types/college" previously)
import { College } from "../../types/college";

interface CollegeCardProps {
  college: College;
  onCompareToggle?: (id: string) => void;
  isCompared?: boolean;
}

export function CollegeCard({ college, onCompareToggle, isCompared }: CollegeCardProps) {
  const router = useRouter();

  return (
    <div className="border rounded-lg p-5 shadow-sm hover:shadow-md transition-shadow bg-white">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-xl font-bold text-gray-900">{college.name}</h3>
          <p className="text-sm text-gray-500">{college.location}</p>
        </div>
        <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded">
          ★ {college.rating}/5
        </span>
      </div>
      
      <div className="mt-4">
        <p className="font-medium text-gray-700">Fees: ${college.fees.toLocaleString()}/yr</p>
      </div>

      <div className="mt-4 flex gap-2">
        <button 
          onClick={() => router.push(`/college/${college.id}`)}
          className="flex-1 bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
        >
          View Details
        </button>
        {onCompareToggle && (
          <button 
            onClick={() => onCompareToggle(college.id)}
            className={`px-4 py-2 rounded-md border ${
              isCompared ? "bg-gray-200 border-gray-400" : "bg-white border-gray-300 hover:bg-gray-50 text-black"
            }`}
          >
            {isCompared ? "Remove" : "Compare"}
          </button>
        )}
      </div>
    </div>
  );
}