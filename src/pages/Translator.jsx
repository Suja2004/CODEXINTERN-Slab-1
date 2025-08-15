import React, { useState } from "react";
import axios from "axios";

const RAPIDAPI_KEY = import.meta.env.VITE_RAPIDAPI_KEY;
const RAPIDAPI_HOST = "google-api31.p.rapidapi.com";

export default function Translator() {
  const [text, setText] = useState("");
  const [target, setTarget] = useState("");
  const [targetCode, setTargetCode] = useState("");
  const [result, setResult] = useState("Your translation will appear here...");
  const [loading, setLoading] = useState(false);

  const languages = [
    { code: "af", name: "Afrikaans" },
    { code: "am", name: "Amharic" },
    { code: "ar", name: "Arabic" },
    { code: "as", name: "Assamese" },
    { code: "az", name: "Azerbaijani" },
    { code: "be", name: "Belarusian" },
    { code: "bg", name: "Bulgarian" },
    { code: "bn", name: "Bangla" },
    { code: "bo", name: "Tibetan" },
    { code: "bs", name: "Bosnian" },
    { code: "ca", name: "Catalan" },
    { code: "cs", name: "Czech" },
    { code: "cy", name: "Welsh" },
    { code: "da", name: "Danish" },
    { code: "de", name: "German" },
    { code: "dv", name: "Divehi" },
    { code: "dz", name: "Dzongkha" },
    { code: "el", name: "Greek" },
    { code: "en", name: "English" },
    { code: "es", name: "Spanish" },
    { code: "et", name: "Estonian" },
    { code: "eu", name: "Basque" },
    { code: "fa", name: "Persian" },
    { code: "fi", name: "Finnish" },
    { code: "fil", name: "Filipino" },
    { code: "fj", name: "Fijian" },
    { code: "fo", name: "Faroese" },
    { code: "fr", name: "French" },
    { code: "fr-CA", name: "French (Canada)" },
    { code: "gd", name: "Scottish Gaelic" },
    { code: "gl", name: "Galician" },
    { code: "gu", name: "Gujarati" },
    { code: "haw", name: "Hawaiian" },
    { code: "he", name: "Hebrew" },
    { code: "hi", name: "Hindi" },
    { code: "hr", name: "Croatian" },
    { code: "ht", name: "Haitian Creole" },
    { code: "hu", name: "Hungarian" },
    { code: "hy", name: "Armenian" },
    { code: "id", name: "Indonesian" },
    { code: "is", name: "Icelandic" },
    { code: "it", name: "Italian" },
    { code: "ja", name: "Japanese" },
    { code: "jv", name: "Javanese" },
    { code: "ka", name: "Georgian" },
    { code: "kk", name: "Kazakh" },
    { code: "kl", name: "Greenlandic" },
    { code: "km", name: "Khmer" },
    { code: "kn", name: "Kannada" },
    { code: "ko", name: "Korean" },
    { code: "ks", name: "Kashmiri" },
    { code: "ku", name: "Kurdish" },
    { code: "ky", name: "Kyrgyz" },
    { code: "la", name: "Latin" },
    { code: "lb", name: "Luxembourgish" },
    { code: "lo", name: "Lao" },
    { code: "lt", name: "Lithuanian" },
    { code: "lv", name: "Latvian" },
    { code: "mg", name: "Malagasy" },
    { code: "mi", name: "Māori" },
    { code: "mk", name: "Macedonian" },
    { code: "ml", name: "Malayalam" },
    { code: "mn", name: "Mongolian" },
    { code: "mr", name: "Marathi" },
    { code: "ms", name: "Malay" },
    { code: "mt", name: "Maltese" },
    { code: "my", name: "Burmese" },
    { code: "ne", name: "Nepali" },
    { code: "nl", name: "Dutch" },
    { code: "no", name: "Norwegian" },
    { code: "ny", name: "Chichewa" },
    { code: "or", name: "Odia" },
    { code: "pa", name: "Punjabi" },
    { code: "pap", name: "Papiamento" },
    { code: "ps", name: "Pashto" },
    { code: "pt", name: "Portuguese (Brazil)" },
    { code: "pt-PT", name: "Portuguese (Portugal)" },
    { code: "qu", name: "Quechua" },
    { code: "ro", name: "Romanian" },
    { code: "ru", name: "Russian" },
    { code: "rw", name: "Kinyarwanda" },
    { code: "sa", name: "Sanskrit" },
    { code: "sd", name: "Sindhi" },
    { code: "si", name: "Sinhala" },
    { code: "sk", name: "Slovak" },
    { code: "sl", name: "Slovenian" },
    { code: "sm", name: "Samoan" },
    { code: "sn", name: "Shona" },
    { code: "so", name: "Somali" },
    { code: "sq", name: "Albanian" },
    { code: "sr", name: "Serbian" },
    { code: "st", name: "Sesotho" },
    { code: "su", name: "Sundanese" },
    { code: "sv", name: "Swedish" },
    { code: "sw", name: "Swahili" },
    { code: "ta", name: "Tamil" },
    { code: "te", name: "Telugu" },
    { code: "tg", name: "Tajik" },
    { code: "th", name: "Thai" },
    { code: "ti", name: "Tigrinya" },
    { code: "tk", name: "Turkmen" },
    { code: "tl", name: "Tagalog" },
    { code: "tn", name: "Setswana" },
    { code: "to", name: "Tongan" },
    { code: "tr", name: "Turkish" },
    { code: "ts", name: "Tsonga" },
    { code: "tt", name: "Tatar" },
    { code: "ug", name: "Uyghur" },
    { code: "uk", name: "Ukrainian" },
    { code: "ur", name: "Urdu" },
    { code: "uz", name: "Uzbek" },
    { code: "vi", name: "Vietnamese" },
    { code: "xh", name: "Xhosa" },
    { code: "yi", name: "Yiddish" },
    { code: "yo", name: "Yoruba" },
    { code: "zh-Hans", name: "Chinese Simplified" },
    { code: "zh-Hant", name: "Chinese Traditional" },
    { code: "zu", name: "Zulu" }
  ];


  const handleLanguageChange = (e) => {
    const name = e.target.value;
    setTarget(name);

    const lang = languages.find((l) => l.name.toLowerCase() === name.toLowerCase());
    setTargetCode(lang ? lang.code : "");
  };

  const translate = async () => {
    if (!text.trim() || !targetCode) return;
    setLoading(true);
    try {
      const response = await axios.post(
        `https://${RAPIDAPI_HOST}/translate`,
        {
          text,
          to: targetCode,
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

      <div className="flex gap-2 mb-3 flex-col lg:flex-row w-full lg:w-4xl">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={5}
          placeholder="Type text here..."
          className="lg:w-full p-3 border rounded mb-3 w-full"
        />
        <div className="flex gap-2 items-center lg:flex-col lg:justify-evenly lg:w-100">
          <input
            list="languages"
            value={target}
            onChange={handleLanguageChange}
            placeholder="Select a language"
            className="border p-3 rounded w-full"
          />
          <datalist id="languages">
            {languages.map((lang) => (
              <option key={lang.code} value={lang.name} />
            ))}
          </datalist>

          <button
            onClick={translate}
            disabled={loading}
            className="bg-blue-600 text-white px-4 py-3 rounded w-full"
          >
            {loading ? "Translating..." : "Translate"}
          </button>
        </div>

      </div>
      <div className="p-3 border rounded bg-gray-50 min-h-[50px] max-w-100 lg:min-w-4xl wrap-break-word text-gray-800">
        {result}
      </div>
    </div>
  );
}
