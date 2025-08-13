import React from "react";
export default function Home() {
    return (
        <div className="space-y-6 flex flex-col items-center justify-center p-6 w-full h-full">
            <div className="p-5 text-center">
                <h1 className=" text-4xl md:text-7xl font-semibold mb-2 text-violet-600 ">Welcome to Tranzo</h1>
                <p className="md:text-lg font-sans mb-2 dark:text-violet-300 mt-8 max-w-3xl">
                    Tranzo is your fast and reliable text translator. Type in English and get instant translations
                    in your favorite language, powered by RapidAPI.
                </p>
            </div>

            <div className="p-5">
                <h2 className="text-2xl font-semibold mb-2 text-violet-500 text-center">How to Use</h2>
                <ol className="list-decimal list-inside dark:text-white space-y-1">
                    <li>Enter your text in the input box.</li>
                    <li>Select your desired language from the dropdown.</li>
                    <li>Click <span className="font-semibold">Translate</span> to see the result instantly.</li>
                </ol>
            </div>
        </div>

    );
}
