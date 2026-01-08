import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import CheckPlagiarism from "./pages/CheckPlagiarism";
import Results from "./pages/Results";
import Algorithm from "./pages/Algorithm";
import About from "./pages/About";

type Source = {
  url: string;
  similarity: number;
};

function App() {
  const [currentPage, setCurrentPage] = useState("home");

  // 🔹 shared global state (CLEANED)
  const [analyzedText, setAnalyzedText] = useState<string>("");
  const [sources, setSources] = useState<Source[]>([]);
  const [plagiarismScore, setPlagiarismScore] = useState<number>(0);

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <Home onNavigate={setCurrentPage} />;

      case "check":
        return (
          <CheckPlagiarism
            setPlagiarismScore={setPlagiarismScore}
            setAnalyzedText={setAnalyzedText}
            setSources={setSources}
          />
        );

      case "results":
        return (
          <Results
            text={analyzedText}
            sources={sources}
            plagiarismScore={plagiarismScore}
          />
        );

      case "algorithm":
        return <Algorithm />;

      case "about":
        return <About />;

      default:
        return <Home onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />
      {renderPage()}
    </div>
  );
}

export default App;
