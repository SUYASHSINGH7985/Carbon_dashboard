import React from "react";
import StatusBadge from "./StatusBadge";
import { generateCertificate } from "../utils/pdfUtils";

const TableRow = ({ credit }) => {
  return (
    <tr className="border-b hover:bg-gray-50">
      <td className="px-4 py-2">{credit.unic_id}</td>
      <td className="px-4 py-2">{credit.project_name}</td>
      <td className="px-4 py-2">{credit.vintage}</td>
      <td className="px-4 py-2">
        <StatusBadge status={credit.status} />
      </td>
      <td className="px-4 py-2">
        {credit.status === "Retired" && (
          <button
            onClick={() => generateCertificate(credit)}
            className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
          >
            Download Certificate
          </button>
        )}
      </td>
    </tr>
  );
};

export default TableRow;
