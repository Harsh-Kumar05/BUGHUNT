import React from 'react';

const BugReport = ({ report }) => {
  return (
    <div className="bg-gray-900 text-white p-4 rounded mt-4">
      <h2 className="text-lg font-bold mb-2">Bug Report</h2>
      <pre>{report || 'No issues detected yet.'}</pre>
    </div>
  );
};

export default BugReport;