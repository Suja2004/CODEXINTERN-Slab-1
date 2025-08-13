import React, { useState, useCallback, useEffect } from "react";

function makeRandomString(length = 8) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let s = "";
  for (let i = 0; i < length; i++) s += chars.charAt(Math.floor(Math.random() * chars.length));
  return s;
}

export default function RandomString() {
  const [length, setLength] = useState(8);
  const [str, setStr] = useState(() => makeRandomString(length));
  const [autoMode, setAutoMode] = useState(false);

  const generate = useCallback(() => {
    setStr(makeRandomString(Number(length) || 8));
  }, [length]);

  useEffect(() => {
    generate();
  }, [length, generate]);

  useEffect(() => {
    if (!autoMode) return;
    const id = setInterval(generate, 3000);
    return () => clearInterval(id);
  }, [autoMode, generate]);

  return (
    <div className="space-y-6 flex flex-col items-center p-6 w-full h-full">
      <h2 className="text-xl font-semibold mb-3">Random String Generator</h2>

      <div className="flex gap-2 items-center mb-4">
        <label className="text-lg">Length</label>
        <input type="number" min="1" max="64" value={length} onChange={(e) => setLength(e.target.value)} className="w-20 p-3 border rounded" />
        <button onClick={generate} className="p-3 bg-blue-600 text-white rounded">Generate</button>
        <label className="ml-4 flex items-center gap-2">
          <input type="checkbox" checked={autoMode} onChange={e => setAutoMode(e.target.checked)} />
          <span className="text-sm">Auto (every 3s)</span>
        </label>
      </div>

      <div className="p-3 border rounded bg-gray-50 font-mono text-lg w-90 sm:max-w-4xl wrap-break-word sm:w-full text-gray-800">{str}</div>
    </div>
  );
}
