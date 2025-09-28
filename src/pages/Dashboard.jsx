import React, { useState } from "react";
import creditsData from "../data/credits.json";
import TableRow from "../components/TableRow";
import SearchBar from "../components/SearchBar";

const Dashboard = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredCredits = creditsData.filter(
    (credit) =>
      credit.project_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      credit.vintage.includes(searchTerm)
  );

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Carbon Credit Dashboard</h1>
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <table className="min-w-full border">
        <thead className="bg-gray-200">
          <tr>
            <th className="px-4 py-2 text-left">UNIC ID</th>
            <th className="px-4 py-2 text-left">Project Name</th>
            <th className="px-4 py-2 text-left">Vintage</th>
            <th className="px-4 py-2 text-left">Status</th>
            <th className="px-4 py-2 text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredCredits.map((credit) => (
            <TableRow key={credit.unic_id} credit={credit} />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Dashboard;
