"use client";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { College } from "../src/types/college";
import { CollegeCard } from "../src/components/ui/CollegeCard";

// Mock data
const MOCK_COLLEGES: College[] = [
  { id: "1", name: "Tech University", location: "San Francisco, CA", fees: 45000, rating: 4.8, tags: ["Engineering"] },
  { id: "2", name: "State College", location: "Austin, TX", fees: 22000, rating: 4.2, tags: ["Liberal Arts"] },
  { id: "3", name: "Global Institute", location: "New York, NY", fees: 55000, rating: 4.5, tags: ["Business"] },
];

export default function CollegeListingPage() {
  const router = useRouter(); 

  const [colleges, setColleges] = useState<College[]>([]);
  const [search, setSearch] = useState("");
  const [compareList, setCompareList] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  const handleCompareClick = () => {
    // Navigate to the new page with IDs in the URL
    router.push(`/compare?ids=${compareList.join(",")}`);
  };

  // Simulate API State Handling
  useEffect(() => {
    const fetchColleges = async () => {
      setLoading(true);
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 500)); 
      
      const filtered = MOCK_COLLEGES.filter(c => 
        c.name.toLowerCase().includes(search.toLowerCase())
      );
      setColleges(filtered);
      setLoading(false);
    };

    fetchColleges();
  }, [search]);

  const toggleCompare = (id: string) => {
    setCompareList(prev => 
      prev.includes(id) 
        ? prev.filter(cId => cId !== id)
        : prev.length < 3 ? [...prev, id] : prev // Limit comparison to 3
    );
  };

  return (
    <main className="max-w-6xl mx-auto p-6">
      <header className="mb-8">
        <h1 className="text-3xl font-bold mb-4">Discover Colleges</h1>
        <input 
          type="text" 
          placeholder="Search colleges by name..." 
          className="w-full max-w-md p-3 border rounded-lg shadow-sm text-black"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </header>

      {/* Compare Banner */}
      {compareList.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg mb-6 flex justify-between items-center">
          <p className="text-blue-800 font-medium">
            {compareList.length} college(s) selected for comparison (Max 3)
          </p>
          <button 
            onClick={handleCompareClick}
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
          >
            Compare Now
          </button>
        </div>
      )}

      {/* Loading State & Grid */}
      {loading ? (
        <div className="text-center py-10 text-gray-500">Loading colleges...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {colleges.map(college => (
            <CollegeCard 
              key={college.id} 
              college={college} 
              onCompareToggle={toggleCompare}
              isCompared={compareList.includes(college.id)}
            />
          ))}
        </div>
      )}
    </main>
  );
}