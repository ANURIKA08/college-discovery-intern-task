"use client";

import { useParams, useRouter } from "next/navigation";


// Extended mock data to include the details required by the assignment
const MOCK_COLLEGES = [
  { 
    id: "1", name: "Tech University", location: "San Francisco, CA", fees: 45000, rating: 4.8, 
    overview: "A premier institution focusing on cutting-edge technology and engineering.",
    courses: ["Computer Science", "Mechanical Engineering", "Data Science"],
    placements: "98% placement rate with an average package of $120k.",
    reviews: ["Amazing campus!", "Tough curriculum but worth it."]
  },
  { 
    id: "2", name: "State College", location: "Austin, TX", fees: 22000, rating: 4.2,
    overview: "A massive public university with a diverse range of programs.",
    courses: ["Liberal Arts", "Business Administration", "Biology"],
    placements: "85% placement rate with strong local industry ties.",
    reviews: ["Great college town.", "Classes can be very large."]
  },
  { 
    id: "3", name: "Global Institute", location: "New York, NY", fees: 55000, rating: 4.5,
    overview: "An elite business school located in the heart of the financial district.",
    courses: ["Finance", "Economics", "International Business"],
    placements: "95% placement rate, heavily recruited by Wall Street.",
    reviews: ["Incredible networking opportunities.", "Very expensive."]
  },
];

export default function CollegeDetailPage() {
  const params = useParams();
  const router = useRouter();
  
  // Find the specific college based on the URL parameter
  const college = MOCK_COLLEGES.find(c => c.id === params.id);

  if (!college) {
    return (
      <div className="p-10 text-center">
        <h1 className="text-2xl font-bold">College Not Found</h1>
        <button onClick={() => router.push('/')} className="text-blue-600 mt-4 underline">Go Home</button>
      </div>
    );
  }

  return (
    <main className="max-w-4xl mx-auto p-6 text-black">
      <button 
        onClick={() => router.push('/')} 
        className="mb-6 text-blue-600 hover:underline flex items-center gap-2"
      >
        ← Back to Search
      </button>

      <div className="bg-white border rounded-lg shadow-sm p-8">
        <div className="flex justify-between items-start border-b pb-6 mb-6">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">{college.name}</h1>
            <p className="text-lg text-gray-600">{college.location}</p>
          </div>
          <span className="bg-blue-100 text-blue-800 text-lg font-bold px-4 py-2 rounded">
            ★ {college.rating}/5
          </span>
        </div>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-3">Overview</h2>
          <p className="text-gray-700 leading-relaxed">{college.overview}</p>
          <p className="text-gray-900 font-medium mt-4">Annual Fees: ${college.fees.toLocaleString()}</p>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <section>
            <h2 className="text-2xl font-semibold mb-3">Top Courses</h2>
            <ul className="list-disc list-inside text-gray-700">
              {college.courses.map((course, idx) => (
                <li key={idx}>{course}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">Placements</h2>
            <p className="text-gray-700">{college.placements}</p>
          </section>
        </div>

        <section className="border-t pt-6">
          <h2 className="text-2xl font-semibold mb-4">Student Reviews</h2>
          <div className="space-y-4">
            {college.reviews.map((review, idx) => (
              <div key={idx} className="bg-gray-50 p-4 rounded-md border text-gray-700 italic">
                &quot;{review}&quot;
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}