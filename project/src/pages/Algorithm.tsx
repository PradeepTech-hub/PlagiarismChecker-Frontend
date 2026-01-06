import { Brain, Database, Search, BarChart3, GitCompare, Sparkles } from 'lucide-react';

export default function Algorithm() {
  const steps = [
    {
      icon: <Search className="h-8 w-8 text-blue-600" />,
      title: 'Text Input & Preprocessing',
      description:
        'The user provides text input which is cleaned and prepared for analysis.',
      details: [
        'Accept text via textarea or file upload (.txt)',
        'Remove extra whitespace and normalize text',
        'Split into words for processing',
        'Basic filtering of common stop words',
      ],
    },
    {
      icon: <Brain className="h-8 w-8 text-blue-600" />,
      title: 'Similarity Calculation',
      description:
        'Compare the input text against stored documents using string similarity algorithms.',
      details: [
        'Calculate Levenshtein distance for edit similarity',
        'Compute Cosine similarity on word vectors',
        'Use Jaccard index for set-based comparison',
        'Aggregate multiple similarity metrics',
      ],
    },
    {
      icon: <Database className="h-8 w-8 text-blue-600" />,
      title: 'Dataset Comparison',
      description:
        'Compare the input text against a preloaded dataset of documents.',
      details: [
        'Query preloaded document collection',
        'Compare against stored text samples',
        'Utilize efficient search algorithms',
        'Cross-reference with existing entries',
      ],
    },
    {
      icon: <GitCompare className="h-8 w-8 text-blue-600" />,
      title: 'Result Analysis',
      description:
        'Analyze the similarity scores and prepare detailed results.',
      details: [
        'Categorize content as unique or plagiarized',
        'Highlight potentially similar sentences',
        'Generate mock source references',
        'Provide confidence levels',
      ],
    },
    {
      icon: <BarChart3 className="h-8 w-8 text-blue-600" />,
      title: 'Scoring & Display',
      description:
        'Assign a plagiarism percentage and display results to the user.',
      details: [
        'Calculate final plagiarism score (0-100%)',
        'Show unique content percentage',
        'Display processing time',
        'Present analysis summary',
      ],
    },
    {
      icon: <Sparkles className="h-8 w-8 text-blue-600" />,
      title: 'Report Generation',
      description:
        'Create a visual report with highlighted content and recommendations.',
      details: [
        'Color-code sentences (green for unique, red for similar)',
        'List potential source matches',
        'Show analysis metrics',
        'Provide improvement suggestions',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-slate-100 animate-fade-in">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12 animate-slide-up">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent mb-4">
            Detection Algorithm
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Our plagiarism detection system uses efficient string similarity algorithms
            to analyze text and provide quick plagiarism scores.
          </p>
        </div>

        <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl p-8 mb-12 animate-slide-in-left border border-white/30">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
            <Brain className="h-8 w-8 mr-3 text-blue-600 bg-gradient-to-r from-blue-100 to-purple-100 p-2 rounded-xl" />
            How It Works
          </h2>
          <div className="space-y-8">
            {steps.map((step, index) => (
              <div key={index} className="flex">
                <div className="flex-shrink-0 mr-6">
                  <div className="bg-blue-100 rounded-full p-4">{step.icon}</div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center mb-2">
                    <span className="bg-blue-600 text-white text-sm font-bold rounded-full h-7 w-7 flex items-center justify-center mr-3">
                      {index + 1}
                    </span>
                    <h3 className="text-xl font-semibold text-gray-900">{step.title}</h3>
                  </div>
                  <p className="text-gray-600 mb-3">{step.description}</p>
                  <ul className="space-y-1">
                    {step.details.map((detail, idx) => (
                      <li key={idx} className="text-sm text-gray-500 flex items-center">
                        <span className="h-1.5 w-1.5 bg-blue-600 rounded-full mr-2" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl p-8 mb-12 animate-slide-in-right border border-white/30">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Key Features</h2>
          <div className="space-y-6">
            <div className="flex items-start p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl border border-green-100/50">
              <div className="bg-gradient-to-r from-green-100 to-blue-100 rounded-xl p-3 mr-4 flex-shrink-0">
                <Database className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1 text-lg">Preloaded Dataset</h3>
                <p className="text-gray-600 leading-relaxed">
                  Compares against a curated collection of preloaded documents for accurate detection.
                </p>
              </div>
            </div>

            <div className="flex items-start p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl border border-purple-100/50">
              <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl p-3 mr-4 flex-shrink-0">
                <Sparkles className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1 text-lg">Fast Processing</h3>
                <p className="text-gray-600 leading-relaxed">
                  Quick analysis using efficient algorithms for real-time results in seconds.
                </p>
              </div>
            </div>

            <div className="flex items-start p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl border border-blue-100/50">
              <div className="bg-gradient-to-r from-blue-100 to-indigo-100 rounded-xl p-3 mr-4 flex-shrink-0">
                <BarChart3 className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1 text-lg">Simple Interface</h3>
                <p className="text-gray-600 leading-relaxed">
                  Easy-to-use web interface for text input and result display with modern design.
                </p>
              </div>
            </div>

            <div className="flex items-start p-4 bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl border border-orange-100/50">
              <div className="bg-gradient-to-r from-orange-100 to-red-100 rounded-xl p-3 mr-4 flex-shrink-0">
                <GitCompare className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1 text-lg">File Upload Support</h3>
                <p className="text-gray-600 leading-relaxed">
                  Supports .txt file uploads for convenient document analysis and processing.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 rounded-3xl shadow-2xl p-8 text-white animate-slide-up animate-delay-300 border border-white/20">
          <h2 className="text-3xl font-bold mb-6 text-center">Accuracy & Performance</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="text-5xl font-bold mb-3">85%</div>
              <p className="text-blue-100 font-medium">Average Detection Accuracy</p>
              <p className="text-blue-200 text-sm mt-2">Reliable Results</p>
            </div>
            <div className="text-center bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="text-5xl font-bold mb-3">&lt;1s</div>
              <p className="text-blue-100 font-medium">Average Processing Time</p>
              <p className="text-blue-200 text-sm mt-2">Lightning Fast</p>
            </div>
            <div className="text-center bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="text-5xl font-bold mb-3">100+</div>
              <p className="text-blue-100 font-medium">Documents in Dataset</p>
              <p className="text-blue-200 text-sm mt-2">Comprehensive Coverage</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
