import React from "react";

const StatusBadge = ({ status }) => {
  const color = status === "Active" ? "bg-green-500" : "bg-gray-400";
  return (
    <span className={`px-2 py-1 rounded text-white font-semibold ${color}`}>
      {status}
    </span>
  );
};

export default StatusBadge;
