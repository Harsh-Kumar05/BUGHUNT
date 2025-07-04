import React, { useState } from 'react';
import CodeEditor from '../components/CodeEditor';
import BugReport from '../components/BugReport';
import axios from 'axios';

const Home = () => {
  const [code, setCode] = useState('// Write your code here');
  const [report, setReport] = useState('');

  const handleDebug = async () => {
    const res = await axios.post('http://localhost:5000/debug', { code });
    setReport(res.data.result);
  };

  return (
    <div className="p-4">
      <CodeEditor code={code} setCode={setCode} />
      <button onClick={handleDebug} className="bg-blue-600 text-white px-4 py-2 mt-4 rounded">Debug</button>
      <BugReport report={report} />
    </div>
  );
};

export default Home;
