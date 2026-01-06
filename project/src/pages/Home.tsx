import { Shield, Zap, Lock, CheckCircle } from 'lucide-react';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  const features = [
    {
      icon: <Shield className="h-8 w-8 text-blue-600" />,
      title: 'Accurate Detection',
      description: 'Advanced algorithms to detect even the most subtle forms of plagiarism',
    },
    {
      icon: <Zap className="h-8 w-8 text-blue-600" />,
      title: 'Fast Analysis',
      description: 'Get results in seconds with our optimized processing engine',
    },
    {
      icon: <Lock className="h-8 w-8 text-blue-600" />,
      title: 'Secure & Private',
      description: 'Your documents are encrypted and never stored on our servers',
    },
    {
      icon: <CheckCircle className="h-8 w-8 text-blue-600" />,
      title: 'Detailed Reports',
      description: 'Comprehensive reports highlighting matched content and sources',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16 animate-slide-up">
          <h1 className="text-6xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent mb-6">
            Ensure Content Originality
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            Detect plagiarism with precision using our advanced AI-powered system.
            Protect your academic and professional integrity with cutting-edge technology.
          </p>
          <button
            onClick={() => onNavigate('check')}
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-2xl text-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105 animate-slide-up animate-delay-200"
          >
            Start Checking Now
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16 animate-slide-in-left animate-delay-300">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border border-white/20"
            >
              <div className="mb-4 p-3 bg-gradient-to-r from-blue-100 to-purple-100 rounded-xl w-fit">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl p-8 md:p-12 animate-slide-in-right animate-delay-500 border border-white/30">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Why Choose Our Plagiarism Checker?
              </h2>
              <p className="text-gray-600 mb-6">
                Our advanced plagiarism detection system uses cutting-edge technology to
                compare your content against millions of sources, ensuring the highest
                level of accuracy and reliability.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Real-time plagiarism detection</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Comprehensive similarity reports</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Support for multiple document formats</span>
                </li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl p-8 flex items-center justify-center border border-white/50">
              <div className="text-center">
                <div className="text-7xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
                  99.9%
                </div>
                <div className="text-xl text-gray-700 font-medium">Accuracy Rate</div>
                <div className="text-sm text-gray-500 mt-2">Industry Leading</div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
