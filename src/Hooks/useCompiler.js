import { useState , useEffect } from "react";
import { LANGUAGES , DEFAULT_CODE , TIME_LIMITS , MEMORY_LIMITS } from "../constants/compiler";


export default function useCompiler() {
    const initialLanguage = LANGUAGES[0];

    const [language, setLanguage] = useState(initialLanguage);
    const [code, setCode] = useState(DEFAULT_CODE[initialLanguage.id]);
    const [timeLimit, setTimeLimit] = useState(TIME_LIMITS[0]);
    const [memoryLimit, setMemoryLimit] = useState(MEMORY_LIMITS[0]);
    const [input, setInput] = useState("2\n3");
    const [output, setOutput] = useState("Sum is : 5");
    const [running, setRunning] = useState(false);

    const normalizeLanguage = (lang) => {
        if (!lang) return LANGUAGES[0];

        // if already object
        if (typeof lang === "object" && lang.id) return lang;

        // if string → convert
        const found = LANGUAGES.find(l => l.id === lang);
        if (found) return found;

        console.error("Invalid language:", lang);
        return LANGUAGES[0];
        };

    const changeLanguage = (lang) => {
          const safeLang = normalizeLanguage(lang);
 
 
        setLanguage(safeLang);
        setCode(DEFAULT_CODE[safeLang.id]);
        setOutput("");
    };

  const getLanguageId = (id) => ({
    python: 71, javascript: 63, cpp: 54, java: 62, c: 50,
  }[id] || 71);


  const runCode = async () => {
    setRunning(true);
    setOutput("");

    try{
        const response = await fetch("https://judge0-ce.p.rapidapi.com/submissions?base64_encoded=true&fields=*", {
            method: "POST",
            headers: {
                "content-type": "application/json",
                "X-RapidAPI-Key": "SIGN-UP-FOR-KEY",
                "X-RapidAPI-Host": "judge0-ce.p.rapidapi.com"
            },
            body: JSON.stringify({
                language_id: getLanguageId(language.id),
                source_code: btoa(code),
                stdin: btoa(input),
            })
        });

        const data = await response.json();
      setOutput(data.stdout || data.stderr || data.compile_output || "No output");
    } catch (error) {
      setOutput("Error occurred while running code");
    } finally {
      setRunning(false);
    }
  };



  return {
    language , changeLanguage,
    code, setCode,
    input, setInput,
    output, setOutput,
    running, runCode,
    timeLimit, setTimeLimit,
    memoryLimit, setMemoryLimit
}
};