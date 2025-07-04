import React from 'react';
import MonacoEditor from '@monaco-editor/react';

const CodeEditor = ({ code, setCode }) => {
  return (
    <div className="p-4">
      <MonacoEditor
        height="400px"
        language="javascript"
        value={code}
        onChange={(val) => setCode(val)}
        theme="vs-dark"
      />
    </div>
  );
};

export default CodeEditor;