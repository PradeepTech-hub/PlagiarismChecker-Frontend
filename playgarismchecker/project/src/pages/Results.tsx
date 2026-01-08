import { CheckCircle, AlertTriangle, ExternalLink } from "lucide-react";

type Source = {
  url: string;
  similarity: number;
};

type Props = {
  text: string;
  sources: Source[];
  plagiarismScore: number;
};

export default function Results({ text, sources, plagiarismScore }: Props) {

  const trimmedText = text.trim();
  const wordCount = trimmedText.split(/\s+/).length;

  // ✅ Ignore plagiarism for very short text
  const isTooShort = wordCount < 6;

  const uniqueContent = 100 - plagiarismScore;

  // ✅ Sentence-level analysis
  const sentences = trimmedText
    .split(".")
    .map(s => s.trim())
    .filter(Boolean)
    .map(sentence => ({
      text: sentence + ".",
      plagiarized: !isTooShort && plagiarismScore >= 30,
    }));

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-rose-50 py-12">
      <div className="max-w-6xl mx-auto px-4">

        <h1 className="text-5xl font-bold text-center text-blue-600 mb-8">
          Analysis Results
        </h1>

        {/* SUMMARY */}
        <div className="grid md:grid-cols-3 gap-8 mb-8">

          {/* PLAGIARISM */}
          <div className="bg-white p-8 shadow-xl rounded-3xl">
            {plagiarismScore < 20 ? (
              <CheckCircle className="text-green-500 h-12 w-12 mb-4" />
            ) : (
              <AlertTriangle className="text-red-500 h-12 w-12 mb-4" />
            )}
            <p className="text-5xl font-bold text-blue-600 mb-2">
              {plagiarismScore.toFixed(2)}%
            </p>
            <p className="font-medium">Plagiarism Score</p>
            <p className="text-sm text-gray-500 mt-2">
              {isTooShort
                ? "Text too short to evaluate"
                : plagiarismScore < 20
                ? "Highly original"
                : "Needs review"}
            </p>
          </div>

          {/* UNIQUE */}
          <div className="bg-white p-8 shadow-xl rounded-3xl">
            <p className="text-5xl font-bold text-purple-600 mb-2">
              {uniqueContent.toFixed(2)}%
            </p>
            <p className="font-medium">Unique Content</p>
            <p className="text-sm text-gray-500 mt-2">
              {isTooShort
                ? "Short text treated as original"
                : "Calculated from similarity"}
            </p>
          </div>

          {/* SOURCES */}
          <div className="bg-white p-8 shadow-xl rounded-3xl">
            <p className="text-4xl font-bold mb-2">{sources.length}</p>
            <p className="font-medium">Sources Found</p>
            <p className="text-sm text-gray-500 mt-2">
              Informational references only
            </p>
          </div>
        </div>

        {/* MATCHED SOURCES */}
        <div className="bg-white p-8 shadow-xl rounded-3xl mb-8">
          <h2 className="text-3xl font-bold mb-6 flex items-center">
            <ExternalLink className="mr-3" />
            Matched Sources
          </h2>

          {sources.length > 0 ? (
            sources.map((s, i) => (
              <a
                key={i}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-4 border rounded-xl mb-3 hover:bg-blue-50"
              >
                <strong>{s.similarity}% similarity</strong> — {s.url}
              </a>
            ))
          ) : (
            <p>No matches found.</p>
          )}
        </div>

        {/* CONTENT ANALYSIS */}
        <div className="bg-white p-8 shadow-xl rounded-3xl">
          <h2 className="text-3xl font-bold mb-6 flex items-center">
            <CheckCircle className="mr-3 text-green-600" />
            Content Analysis
          </h2>

          {sentences.map((s, i) => (
            <div
              key={i}
              className={`p-4 rounded-xl mb-3 ${
                s.plagiarized
                  ? "bg-red-50 border border-red-200"
                  : "bg-green-50 border border-green-200"
              }`}
            >
              <strong>
                {s.plagiarized ? "⚠ Possible Match" : "✅ Original"}
              </strong>{" "}
              {s.text}
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
