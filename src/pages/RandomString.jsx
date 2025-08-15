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
  const [showHelp, setShowHelp] = useState(false);

  const generate = useCallback(() => {
    setStr(makeRandomString(Number(length) || 8));
  }, [length]);

  useEffect(() => {
    generate();
  }, [length, generate]);

  useEffect(() => {
    if (!autoMode) return;
    const id = setInterval(generate, 5000);
    return () => clearInterval(id);
  }, [autoMode, generate]);

  return (
    <>
      {showHelp && (
        <div className="fixed inset-0 bg-[#0000007a] flex justify-center items-center z-50 p-4" onClick={() => setShowHelp(false)}
        >
          <div className="bg-white dark:bg-[#0f172a] p-6 rounded-xl shadow-lg max-w-lg w-full relative">
            <button
              onClick={() => setShowHelp(false)}
              className="absolute top-2 right-3 text-2xl font-bold text-gray-600 hover:text-red-500"
            >
              ×
            </button>

            <h3 className="text-lg font-semibold text-violet-500 text-center mb-3">
              How to Use
            </h3>
            <ol className="list-decimal list-inside dark:text-white space-y-1">
              <li>Choose the length of your random string.</li>
              <li>Pick whether to include numbers, symbols, or uppercase letters.</li>
              <li>
                Click <span className="font-semibold">Generate</span> to instantly get your result.
              </li>
            </ol>
          </div>
        </div>
      )}

      <div className="space-y-6 flex flex-col items-center p-5 w-full h-full z-0">
        <h2 className="text-xl font-semibold mb-10 relative">Random String Generator
          <button
            onClick={() => setShowHelp(true)}
            className="absolute top-0 right-[-50px]  text-white px-3 py-1 rounded-full text-lg hover:bg-violet-600 transition-colors"
            title="How to use"
          >
            ?
          </button>
        </h2>
        <div className="flex gap-2 items-center mb-4">
          <label className="text-lg">Length</label>
          <input
            type="number"
            min="1"
            max="64"
            value={length}
            onChange={(e) => setLength(e.target.value)}
            className="max-w-50 p-3 border rounded"
          />
          <button
            onClick={generate}
            className="p-3 bg-blue-600 text-white rounded"
          >
            Generate
          </button>

        </div>
        <label className="ml-4 flex items-center gap-2">
          <input
            type="checkbox"
            checked={autoMode}
            onChange={(e) => setAutoMode(e.target.checked)}
          />
          <span className="text-sm">Auto (every 5s)</span>
        </label>
        <div className="p-3 border rounded bg-gray-50 font-mono text-lg w-full sm:max-w-4xl break-words sm:w-full text-gray-800">
          {str}
        </div>
      </div>
    </>
  );
}
