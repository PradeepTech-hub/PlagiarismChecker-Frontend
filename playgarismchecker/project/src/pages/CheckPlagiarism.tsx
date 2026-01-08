import { useState, useEffect } from "react";
import { Upload, FileText, AlertCircle } from "lucide-react";
import mammoth from 'mammoth';
import * as pdfjsLib from 'pdfjs-dist';
import type { TextItem } from 'pdfjs-dist/types/src/display/api';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';

// Set PDF.js worker
pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

type Source = {
  url: string;
  similarity: number;
};

type Props = {
  setPlagiarismScore: (v: number) => void;
  setAnalyzedText: (v: string) => void;
  setSources: (s: Source[]) => void;
};

const CheckPlagiarism = ({
  setPlagiarismScore,
  setAnalyzedText,
  setSources,
}: Props) => {
  const [text, setText] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<number | null>(null);
  const [animatedResult, setAnimatedResult] = useState(0);
  const [isLoadingFile, setIsLoadingFile] = useState(false);

  const [analysisTime, setAnalysisTime] = useState<number | null>(null);
  const [accuracyLabel, setAccuracyLabel] = useState("—");
  const [secureLabel, setSecureLabel] = useState("—");

  useEffect(() => {
    if (result !== null) {
      const timer = setTimeout(() => {
        setAnimatedResult(result);
      }, 500); // Delay to start animation
      return () => clearTimeout(timer);
    }
  }, [result]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsLoadingFile(true);

    if (
      file.type !== "text/plain" &&
      !file.name.toLowerCase().endsWith(".txt") &&
      file.type !== "application/vnd.openxmlformats-officedocument.wordprocessingml.document" &&
      !file.name.toLowerCase().endsWith(".docx") &&
      file.type !== "application/pdf" &&
      !file.name.toLowerCase().endsWith(".pdf")
    ) {
      alert("Only .txt, .docx, and .pdf files are supported");
      setIsLoadingFile(false);
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      alert("File size must be less than 10MB");
      setIsLoadingFile(false);
      return;
    }

    const fileExtension = file.name.toLowerCase().split('.').pop();

    if (fileExtension === 'txt') {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          setText(reader.result);
        }
        setIsLoadingFile(false);
      };
      reader.onerror = () => {
        alert("Error reading file");
        setIsLoadingFile(false);
      };
      reader.readAsText(file);
    } else if (fileExtension === 'docx') {
      const reader = new FileReader();
      reader.onload = async (e) => {
        try {
          const arrayBuffer = e.target?.result as ArrayBuffer;
          const result = await mammoth.extractRawText({ arrayBuffer });
          setText(result.value);
        } catch {
          alert("Error parsing .docx file");
        }
        setIsLoadingFile(false);
      };
      reader.readAsArrayBuffer(file);
    } else if (fileExtension === 'pdf') {
      const reader = new FileReader();
      reader.onload = async (e) => {
        try {
          const arrayBuffer = e.target?.result as ArrayBuffer;
          const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
          let text = '';
          for (let i = 1; i <= pdf.numPages; i++) {
            const page = await pdf.getPage(i);
            const textContent = await page.getTextContent();
            text += textContent.items.filter(item => 'str' in item).map((item: TextItem) => item.str).join(' ') + '\n';
          }
          setText(text);
        } catch {
          alert("Error parsing .pdf file");
        }
        setIsLoadingFile(false);
      };
      reader.readAsArrayBuffer(file);
    } else {
      alert("Unsupported file type");
      setIsLoadingFile(false);
    }

    e.target.value = "";
  };

  // 🔥 MAIN ANALYZE FUNCTION
  const handleAnalyze = async () => {
    if (!text.trim()) {
      alert("Please enter some text or upload a document");
      return;
    }

    setIsAnalyzing(true);
    setResult(null);
    setAnimatedResult(0);
    setAccuracyLabel("—");
    setSecureLabel("—");
    setAnalysisTime(null);

    const startTime = performance.now();

    try {
      const response = await fetch(
        "http://localhost:8081/api/plagiarism/check",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ text }),
        }
      );

      const data = await response.json();

      const percentage = Number(data.plagiarismPercentage.toFixed(2));

      // ✅ store global data
      setPlagiarismScore(percentage);
      setAnalyzedText(text);
      setSources(data.sources || []);

      setResult(percentage);

      if (percentage >= 80) setAccuracyLabel("High Accuracy");
      else if (percentage >= 40) setAccuracyLabel("Moderate Accuracy");
      else setAccuracyLabel("Low Accuracy");

      setSecureLabel("Data not stored");

      // Results displayed on this page

    } catch (error) {
      console.error(error);
      alert("Backend not running or API error");
    }

    setAnalysisTime(Math.round(performance.now() - startTime));
    setIsAnalyzing(false);
  };

  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-4 px-4 sm:py-8 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">

        <div className="text-center mb-6 sm:mb-8">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent mb-3 sm:mb-4">
            Check for Plagiarism
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            Paste text or upload a document to check plagiarism in real time.
          </p>
        </div>

        <div className="bg-white/90 backdrop-blur-lg rounded-2xl sm:rounded-3xl shadow-xl sm:shadow-2xl p-4 sm:p-6 lg:p-8 mb-4 sm:mb-6 border border-white/30">

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste your text here or upload a document..."
            rows={6}
            className="w-full p-3 sm:p-4 border-2 border-gray-200 rounded-xl sm:rounded-2xl resize-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200 transition-all"
          />

          <div className="text-sm text-gray-500 mt-2 sm:mt-3 mb-3 sm:mb-4 flex items-center justify-between">
            <div className="flex items-center">
              <FileText className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">{wordCount} words</span>
              <span className="sm:hidden">{wordCount}w</span>
            </div>
          </div>

          <label className="block border-2 border-dashed border-gray-300 rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 text-center cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-all duration-300 bg-gray-50/50">
            <Upload className="h-6 w-6 sm:h-8 sm:w-8 text-gray-400 mx-auto mb-2 sm:mb-3" />
            <p className="text-sm sm:text-base text-gray-600 font-medium">
              {isLoadingFile ? "Loading file..." : "Upload .txt, .docx, or .pdf file"}
            </p>
            <p className="text-xs sm:text-sm text-gray-400 mt-1">Drag and drop or click to select</p>
            <input
              type="file"
              accept="text/plain,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/pdf"
              className="hidden"
              onChange={handleFileUpload}
            />
          </label>

          <button
            onClick={handleAnalyze}
            disabled={isAnalyzing}
            className="w-full mt-4 sm:mt-6 py-3 sm:py-4 rounded-xl sm:rounded-2xl text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-500 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:transform-none flex items-center justify-center text-sm sm:text-base"
          >
            {isAnalyzing ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Analyzing...
              </>
            ) : (
              "Check for Plagiarism"
            )}
          </button>

          {result !== null && (
            <div className="mt-6 sm:mt-8 text-center">
              <div className="relative inline-block">
                <div className="w-32 h-32 sm:w-36 sm:h-36 lg:w-40 lg:h-40 mx-auto mb-3 sm:mb-4 bg-gradient-to-br from-white to-gray-50 rounded-full shadow-xl sm:shadow-2xl p-3 sm:p-4">
                  <CircularProgressbar
                    value={animatedResult}
                    text={`${animatedResult.toFixed(1)}%`}
                    styles={buildStyles({
                      textColor: '#1f2937',
                      pathColor: animatedResult > 50 ? '#ef4444' : animatedResult > 20 ? '#f59e0b' : '#10b981',
                      trailColor: '#f3f4f6',
                      textSize: '14px',
                      pathTransitionDuration: 1.5,
                      strokeLinecap: 'round',
                    })}
                  />
                </div>
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-400/20 to-purple-400/20 pointer-events-none"></div>
              </div>
              <p className="text-gray-700 font-semibold text-base sm:text-lg">Plagiarism Score</p>
              <p className="text-xs sm:text-sm text-gray-500 mt-1 px-4">
                {animatedResult > 50 ? 'High plagiarism detected' : animatedResult > 20 ? 'Moderate plagiarism' : 'Low plagiarism'}
              </p>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          <div className="bg-white p-4 sm:p-6 shadow-lg rounded-xl sm:rounded-2xl border border-gray-100 hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center mb-2 sm:mb-3">
              <FileText className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600 mr-2 sm:mr-3" />
              <span className="text-xs sm:text-sm font-medium text-gray-500 uppercase tracking-wide">Analysis Time</span>
            </div>
            <p className="text-xl sm:text-2xl font-bold text-gray-900">{analysisTime ? `${analysisTime} ms` : "—"}</p>
          </div>

          <div className="bg-white p-4 sm:p-6 shadow-lg rounded-xl sm:rounded-2xl border border-gray-100 hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center mb-2 sm:mb-3">
              <AlertCircle className="h-5 w-5 sm:h-6 sm:w-6 text-green-600 mr-2 sm:mr-3" />
              <span className="text-xs sm:text-sm font-medium text-gray-500 uppercase tracking-wide">Accuracy</span>
            </div>
            <p className="text-base sm:text-lg font-semibold text-gray-900">{accuracyLabel}</p>
          </div>

          <div className="bg-white p-4 sm:p-6 shadow-lg rounded-xl sm:rounded-2xl border border-gray-100 hover:shadow-xl transition-shadow duration-300 sm:col-span-2 lg:col-span-1">
            <div className="flex items-center mb-2 sm:mb-3">
              <Upload className="h-5 w-5 sm:h-6 sm:w-6 text-purple-600 mr-2 sm:mr-3" />
              <span className="text-xs sm:text-sm font-medium text-gray-500 uppercase tracking-wide">Security</span>
            </div>
            <p className="text-base sm:text-lg font-semibold text-gray-900">{secureLabel}</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default CheckPlagiarism;
