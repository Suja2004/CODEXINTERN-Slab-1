import React from "react";

export default function Home() {
    return (
        <div className="space-y-6 flex flex-col items-center justify-center p-6 w-full h-full">
            <div className="p-5 text-center">
                <h1 className="text-4xl md:text-7xl font-semibold mb-2 text-violet-600">
                    Welcome to Tranzo
                </h1>
                <p className="md:text-lg font-sans mb-2 dark:text-violet-300 mt-8 max-w-3xl">
                    Tranzo is your fast and reliable text translator. Type in English and get instant translations
                    in your favorite language, powered by RapidAPI.
                </p>
            </div>

            <div className="p-5 bg-white dark:bg-[#0f172a] rounded-2xl shadow-lg max-w-xl">
                <h2 className="text-2xl font-bold mb-4 text-violet-500 text-center">
                    How to Use Tranzo
                </h2>
                <ol className="list-decimal list-inside space-y-2 text-gray-700 dark:text-gray-200">
                    <li>
                        <span className="font-semibold">Type or paste</span> your text into the input box.
                    </li>
                    <li>
                        <span className="font-semibold">Pick a language</span> from the dropdown list.
                    </li>
                    <li>
                        Click <span className="font-semibold text-violet-500">Translate</span> and get your result instantly.
                    </li>
                </ol>
            </div>
            <footer className="absolute bottom-0 p-10 w-full text-center">
                <a className="text-md text-violet-500 dark:text-violet-400 mt-6" href="https://sujankumark.netlify.app/" target="_blank" rel="noopener noreferrer">
                    © 2025 Tranzo. All rights reserved.
                </a>
            </footer>
        </div>
    );
}
