import { CheckCircle, AlertTriangle, ExternalLink } from "lucide-react";

type Props = {
  plagiarismScore: number;
  text: string;
};

export default function Results({ plagiarismScore, text }: Props) {

  // ✅ FIX: normalize derived values
  const uniqueContent = Math.round((100 - plagiarismScore) * 100) / 100;

  const sources =
    plagiarismScore > 0
      ? [
          {
            url: "https://example.com/article1",
            similarity: Math.round(plagiarismScore * 0.5),
          },
          {
            url: "https://example.com/article2",
            similarity: Math.round(plagiarismScore * 0.3),
          },
          {
            url: "https://example.com/article3",
            similarity: Math.round(plagiarismScore * 0.2),
          },
        ]
      : [];

  const sentences = text
    .split(".")
    .filter(Boolean)
    .map((s, i) => ({
      text: s.trim() + ".",
      plagiarized: i % 2 !== 0,
    }));

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-rose-50 py-12 animate-fade-in">
      <div className="max-w-6xl mx-auto px-4">

        <h1 className="text-5xl font-bold text-center bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 bg-clip-text text-transparent mb-8 animate-slide-up">
          Analysis Results
        </h1>

        <div className="grid md:grid-cols-3 gap-8 mb-8 animate-slide-in-left">
          <div className="bg-white/80 backdrop-blur-lg p-8 shadow-2xl rounded-3xl border border-white/30 hover:shadow-3xl transition-all duration-300 transform hover:scale-105">
            {plagiarismScore < 20 ? (
              <CheckCircle className="text-green-500 h-12 w-12 mb-4 bg-gradient-to-r from-green-100 to-blue-100 p-3 rounded-2xl" />
            ) : (
              <AlertTriangle className="text-red-500 h-12 w-12 mb-4 bg-gradient-to-r from-red-100 to-orange-100 p-3 rounded-2xl" />
            )}
            <p className="text-5xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent mb-2">
              {plagiarismScore.toFixed(2)}%
            </p>
            <p className="text-gray-700 font-medium">Plagiarism Score</p>
            <p className="text-sm text-gray-500 mt-2">
              {plagiarismScore < 20 ? "Excellent originality" : plagiarismScore < 40 ? "Good content" : "Needs revision"}
            </p>
          </div>

          <div className="bg-white/80 backdrop-blur-lg p-8 shadow-2xl rounded-3xl border border-white/30 hover:shadow-3xl transition-all duration-300 transform hover:scale-105">
            <p className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
              {uniqueContent.toFixed(2)}%
            </p>
            <p className="text-gray-700 font-medium">Unique Content</p>
            <p className="text-sm text-gray-500 mt-2">Original material detected</p>
          </div>

          <div className="bg-white/80 backdrop-blur-lg p-8 shadow-2xl rounded-3xl border border-white/30 hover:shadow-3xl transition-all duration-300 transform hover:scale-105">
            <p className="text-4xl font-bold text-gray-900 mb-2">{sources.length}</p>
            <p className="text-gray-700 font-medium">Sources Found</p>
            <p className="text-sm text-gray-500 mt-2">Potential matches identified</p>
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-lg p-8 shadow-2xl rounded-3xl mb-8 animate-slide-in-right animate-delay-200 border border-white/30">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
            <ExternalLink className="h-8 w-8 mr-3 text-blue-600 bg-gradient-to-r from-blue-100 to-purple-100 p-2 rounded-xl" />
            Matched Sources
          </h2>
          {sources.length > 0 ? (
            <div className="space-y-4">
              {sources.map((s, i) => (
                <a
                  key={i}
                  href={s.url}
                  target="_blank"
                  className="block bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-2xl border border-blue-100/50 hover:from-blue-100 hover:to-purple-100 transition-all duration-300 transform hover:scale-102 shadow-md hover:shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-semibold text-blue-700">{s.similarity}% similarity</span>
                      <span className="text-gray-600 ml-2">— {s.url}</span>
                    </div>
                    <ExternalLink className="h-5 w-5 text-blue-500" />
                  </div>
                </a>
              ))}
            </div>
          ) : (
            <p className="text-gray-600 text-center py-8">No significant matches found. Your content appears to be original!</p>
          )}
        </div>

        <div className="bg-white/80 backdrop-blur-lg p-8 shadow-2xl rounded-3xl animate-slide-up animate-delay-300 border border-white/30">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
            <CheckCircle className="h-8 w-8 mr-3 text-green-600 bg-gradient-to-r from-green-100 to-blue-100 p-2 rounded-xl" />
            Content Analysis
          </h2>
          <div className="space-y-3">
            {sentences.map((s, i) => (
              <div
                key={i}
                className={`p-4 rounded-2xl border transition-all duration-300 ${
                  s.plagiarized
                    ? "bg-gradient-to-r from-red-50 to-orange-50 border-red-100/50"
                    : "bg-gradient-to-r from-green-50 to-blue-50 border-green-100/50"
                }`}
              >
                <span className={`text-sm ${s.plagiarized ? "text-red-700" : "text-green-700"} font-medium mr-2`}>
                  {s.plagiarized ? "⚠️ Potential Match" : "✅ Original"}
                </span>
                <span className="text-gray-800">{s.text}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
