import { useState } from "react";
import { Upload, FileText, AlertCircle } from "lucide-react";

type Props = {
  setPlagiarismScore: (v: number) => void;
  setAnalyzedText: (v: string) => void;
};

const CheckPlagiarism = ({
  setPlagiarismScore,
  setAnalyzedText,
}: Props) => {
  const [text, setText] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<number | null>(null);
  const [isLoadingFile, setIsLoadingFile] = useState(false);

  const [analysisTime, setAnalysisTime] = useState<number | null>(null);
  const [accuracyLabel, setAccuracyLabel] = useState("—");
  const [secureLabel, setSecureLabel] = useState("—");

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    console.log("Selected file:", file); // Log file details

    setIsLoadingFile(true);

    // Check if the file is a .txt file
    if (file.type !== 'text/plain' && !file.name.toLowerCase().endsWith('.txt')) {
      alert("Only .txt files are supported");
      setIsLoadingFile(false);
      return;
    }

    // Check file size (10MB limit)
    const maxSize = 10 * 1024 * 1024; // 10MB in bytes
    if (file.size > maxSize) {
      alert("File size must be less than 10MB");
      setIsLoadingFile(false);
      return;
    }

    console.log("File size:", file.size); // Log the file size

    const reader = new FileReader();

    reader.onload = () => {
      const fileContent = reader.result;
      console.log("File content loaded:", fileContent); // Log the loaded file content

      if (typeof fileContent === "string") {
        setText(fileContent);
        setIsLoadingFile(false);
      } else {
        console.error("File content is not a string:", fileContent);
        alert("Error processing the file.");
        setIsLoadingFile(false);
      }
    };

    reader.onerror = () => {
      console.error("Error reading file:", reader.error);
      alert("Error reading file. Please try again.");
      setIsLoadingFile(false);
    };

    reader.readAsText(file); // Read the file as text

    // Reset the input value to allow selecting the same file again
    e.target.value = '';
  };

  const handleAnalyze = async () => {
    if (!text.trim()) {
      alert("Please enter some text or upload a document");
      return;
    }

    setIsAnalyzing(true);
    setResult(null);
    setAccuracyLabel("—");
    setSecureLabel("—");
    setAnalysisTime(null);

    const startTime = performance.now();

    try {
      const response = await fetch(
        `http://localhost:8080/api/check?text=${encodeURIComponent(text)}`
      );

      const raw = Number(await response.text());
      const percentage = Math.round(raw * 100) / 100;

      // ✅ store globally for Results page
      setPlagiarismScore(percentage);
      setAnalyzedText(text);

      // ✅ show result on same page
      setResult(percentage);

      if (percentage >= 80) setAccuracyLabel("High Accuracy");
      else if (percentage >= 40) setAccuracyLabel("Moderate Accuracy");
      else setAccuracyLabel("Low Accuracy");

      setSecureLabel("Data not stored");

    } catch (err) {
      console.error(err);
      alert("Backend not running");
    }

    setAnalysisTime(Math.round(performance.now() - startTime));
    setIsAnalyzing(false);
  };

  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-8 px-4 animate-fade-in">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8 animate-slide-up">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent mb-4">
            Check for Plagiarism
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Paste text or upload a document to check for plagiarism with advanced algorithms.
          </p>
        </div>

        <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl p-8 mb-6 animate-slide-in-left border border-white/30">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste your text here or upload a document..."
            rows={8}
            className="w-full p-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 resize-none text-gray-700 placeholder-gray-400 transition-all duration-300"
          />

          <div className="text-sm text-gray-500 mt-3 mb-4 flex items-center">
            <FileText className="h-4 w-4 mr-2" />
            {wordCount} words
          </div>

          <label className="relative block border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center mt-6 cursor-pointer hover:border-blue-400 hover:bg-blue-50/50 transition-all duration-300 group overflow-hidden">
            {isLoadingFile ? (
              <>
                <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-500 mx-auto mb-3"></div>
                <p className="text-blue-600 font-medium">Loading file...</p>
              </>
            ) : (
              <>
                <Upload className="mx-auto h-10 w-10 text-gray-400 group-hover:text-blue-500 mb-3 transition-colors" />
                <p className="text-gray-600 group-hover:text-blue-600 font-medium">Click to upload a .txt document</p>
                <p className="text-sm text-gray-400 mt-1">Maximum file size: 10MB</p>
              </>
            )}
            <input
              type="file"
              accept=".txt"
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              onChange={handleFileUpload}
              disabled={isLoadingFile}
            />
          </label>

          <button
            onClick={handleAnalyze}
            disabled={isAnalyzing}
            className={`w-full mt-6 py-4 rounded-2xl font-semibold text-white text-lg transition-all duration-300 transform hover:scale-105 shadow-xl ${
              isAnalyzing
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-blue-500/25"
            }`}
          >
            {isAnalyzing ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Analyzing...
              </div>
            ) : (
              "Check for Plagiarism"
            )}
          </button>

          {result !== null && (
            <div className="mt-8 text-center animate-slide-up">
              <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-6 border border-green-100/50">
                <p className="text-5xl font-extrabold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent mb-2">
                  {result.toFixed(2)}%
                </p>
                <p className="text-gray-700 font-medium">Plagiarism Score</p>
                <p className="text-sm text-gray-500 mt-1">
                  {result < 20 ? "Excellent! Very low plagiarism detected." :
                   result < 40 ? "Good! Moderate plagiarism level." :
                   "High plagiarism detected. Consider revising your content."}
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-slide-in-right animate-delay-300">
          <div className="bg-white/80 backdrop-blur-sm p-6 shadow-xl rounded-2xl border border-white/30 hover:shadow-2xl transition-all duration-300">
            <FileText className="h-8 w-8 text-blue-600 mb-3 bg-gradient-to-r from-blue-100 to-purple-100 p-2 rounded-xl w-fit" />
            <p className="font-semibold text-gray-900">
              {analysisTime ? `Analyzed in ${analysisTime} ms` : "Instant analysis"}
            </p>
            <p className="text-sm text-gray-600 mt-1">Processing Speed</p>
          </div>

          <div className="bg-white/80 backdrop-blur-sm p-6 shadow-xl rounded-2xl border border-white/30 hover:shadow-2xl transition-all duration-300">
            <AlertCircle className="h-8 w-8 text-green-600 mb-3 bg-gradient-to-r from-green-100 to-blue-100 p-2 rounded-xl w-fit" />
            <p className="font-semibold text-gray-900">{accuracyLabel}</p>
            <p className="text-sm text-gray-600 mt-1">Detection Quality</p>
          </div>

          <div className="bg-white/80 backdrop-blur-sm p-6 shadow-xl rounded-2xl border border-white/30 hover:shadow-2xl transition-all duration-300">
            <Upload className="h-8 w-8 text-purple-600 mb-3 bg-gradient-to-r from-purple-100 to-pink-100 p-2 rounded-xl w-fit" />
            <p className="font-semibold text-gray-900">{secureLabel}</p>
            <p className="text-sm text-gray-600 mt-1">Privacy & Security</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckPlagiarism;
