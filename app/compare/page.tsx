"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { Suspense } from "react";
import { College } from "../../src/types/college"; 

const MOCK_COLLEGES: College[] = [
  { id: "1", name: "Tech University", location: "San Francisco, CA", fees: 45000, rating: 4.8, tags: ["Engineering"] },
  { id: "2", name: "State College", location: "Austin, TX", fees: 22000, rating: 4.2, tags: ["Liberal Arts"] },
  { id: "3", name: "Global Institute", location: "New York, NY", fees: 55000, rating: 4.5, tags: ["Business"] },
];

// 1. We move the main logic into an inner component
function CompareContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  const idsParam = searchParams.get("ids");
  const idsArray = idsParam ? idsParam.split(",") : [];
  const comparedColleges = MOCK_COLLEGES.filter(c => idsArray.includes(c.id));

  if (comparedColleges.length === 0) {
    return <div className="p-10 text-center text-black">No colleges selected for comparison.</div>;
  }

  return (
    <main className="max-w-6xl mx-auto p-6">
      <button 
        onClick={() => router.back()} 
        className="mb-6 text-blue-600 hover:underline flex items-center gap-2"
      >
        ← Back to Search
      </button>

      <h1 className="text-3xl font-bold mb-8">Compare Colleges</h1>

      <div className="overflow-x-auto shadow-sm border rounded-lg">
        <table className="w-full text-left bg-white border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b">
              <th className="p-4 font-semibold text-gray-700 w-1/4">Feature</th>
              {comparedColleges.map(college => (
                <th key={college.id} className="p-4 font-bold text-gray-900 w-1/4 border-l">
                  {college.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr className="border-b hover:bg-gray-50">
              <td className="p-4 font-medium text-gray-700">Location</td>
              {comparedColleges.map(college => (
                <td key={college.id} className="p-4 text-gray-600 border-l">{college.location}</td>
              ))}
            </tr>
            <tr className="border-b hover:bg-gray-50">
              <td className="p-4 font-medium text-gray-700">Fees (Annual)</td>
              {comparedColleges.map(college => (
                <td key={college.id} className="p-4 text-gray-600 border-l">
                  ${college.fees.toLocaleString()}
                </td>
              ))}
            </tr>
            <tr className="border-b hover:bg-gray-50">
              <td className="p-4 font-medium text-gray-700">Rating</td>
              {comparedColleges.map(college => (
                <td key={college.id} className="p-4 text-gray-600 border-l">
                  <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded">
                    ★ {college.rating}/5
                  </span>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </main>
  );
}

// 2. We wrap that inner component in a Suspense boundary for the default export
export default function ComparePage() {
  return (
    <Suspense fallback={<div className="p-10 text-center">Loading comparison...</div>}>
      <CompareContent />
    </Suspense>
  );
}