import React, { useState } from "react";
import axios from "axios";

const RAPIDAPI_KEY = import.meta.env.VITE_RAPIDAPI_KEY;
const RAPIDAPI_HOST = "google-api31.p.rapidapi.com";

export default function Translator() {
  const [text, setText] = useState("");
  const [target, setTarget] = useState("fr");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const translate = async () => {
    if (!text.trim()) return;
    setLoading(true);
    try {
      const response = await axios.post(
        `https://${RAPIDAPI_HOST}/translate`,
        {
          text,
          to: target,
          from_lang: ""
        },
        {
          headers: {
            "Content-Type": "application/json",
            "x-rapidapi-key": RAPIDAPI_KEY,
            "x-rapidapi-host": RAPIDAPI_HOST
          }
        }
      );
      console.log("API Response:", response.data);

      setResult(response?.data[0]?.translated || "No translation found");
    } catch (err) {
      console.error(err);
      setResult("Error: Check console for details");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Text Translator</h2>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={4}
        placeholder="Type text here..."
        className="md:w-full p-3 border rounded mb-3 w-full"
      />
      <div className="flex gap-2 mb-3 flex-col-reverse md:flex-row w-100 md:w-4xl">
        <div className="p-3 border rounded bg-gray-50 min-h-[50px] max-w-100 md:min-w-xl wrap-break-word text-gray-800">
          {result}
        </div>
        <div className="flex gap-2 items-center md:flex-col md:justify-evenly md:w-xl">
          <select
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            className="border p-3 rounded w-full open:bg-[#10172a] open:text-blue-500"
          >
            <option value="fr">French</option>
            <option value="es">Spanish</option>
            <option value="de">German</option>
            <option value="hi">Hindi</option>
            <option value="zh">Chinese</option>
          </select>
          <button
            onClick={translate}
            disabled={loading}
            className="bg-blue-600 text-white px-4 py-3 rounded w-full"
          >
            {loading ? "Translating..." : "Translate"}
          </button>
        </div>
      </div>

    </div>
  );
}
