import { useState } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import CheckPlagiarism from './pages/CheckPlagiarism';
import Results from './pages/Results';
import Algorithm from './pages/Algorithm';
import About from './pages/About';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  // 🔹 shared data
  const [plagiarismScore, setPlagiarismScore] = useState<number>(0);
  const [analyzedText, setAnalyzedText] = useState<string>("");

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={setCurrentPage} />;

      case 'check':
        return (
         <CheckPlagiarism
  setPlagiarismScore={setPlagiarismScore}
  setAnalyzedText={setAnalyzedText}
/>

        );

      case 'results':
        return (
          <Results
            plagiarismScore={plagiarismScore}
            text={analyzedText}
          />
        );

      case 'algorithm':
        return <Algorithm />;

      case 'about':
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
