import { Target, Users, Award, Heart, Mail, MapPin, Phone } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: <Target className="h-8 w-8 text-blue-600" />,
      title: 'Our Mission',
      description:
        'To promote academic integrity and original thinking by providing accessible, accurate plagiarism detection tools for students, educators, and professionals worldwide.',
    },
    {
      icon: <Award className="h-8 w-8 text-blue-600" />,
      title: 'Our Vision',
      description:
        'A world where original content is valued and protected, where creators can verify authenticity with confidence, and academic honesty is the standard.',
    },
    {
      icon: <Heart className="h-8 w-8 text-blue-600" />,
      title: 'Our Values',
      description:
        'Integrity, innovation, and accessibility drive everything we do. We believe in transparent technology and protecting intellectual property rights.',
    },
  ];

  const team = [
    { role: 'Founded', value: '2020' },
    { role: 'Team Members', value: '50+' },
    { role: 'Users Worldwide', value: '1M+' },
    { role: 'Documents Checked', value: '10M+' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-indigo-50 relative overflow-hidden animate-fade-in">
      <div className="absolute top-16 right-32 w-80 h-80 bg-gradient-to-r from-amber-300/30 to-orange-300/30 rounded-full blur-3xl animate-bounce"></div>
      <div className="absolute bottom-16 left-32 w-96 h-96 bg-gradient-to-r from-orange-300/30 to-red-300/30 rounded-full blur-3xl animate-pulse"></div>
      <div className="relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12 animate-slide-up">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent mb-4">
            About Us
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We're dedicated to maintaining academic integrity and promoting original content
            through cutting-edge plagiarism detection technology.
          </p>
        </div>

        <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl p-8 md:p-12 mb-12 animate-slide-in-left border border-white/30">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Who We Are</h2>
              <p className="text-gray-600 mb-4">
                PlagiarismChecker was founded by a team of educators, researchers, and
                technologists who recognized the growing need for reliable, accessible
                plagiarism detection tools in the digital age.
              </p>
              <p className="text-gray-600 mb-4">
                With the exponential growth of online content, ensuring originality has
                become more challenging than ever. Our platform combines advanced AI,
                machine learning, and comprehensive databases to provide the most accurate
                plagiarism detection available.
              </p>
              <p className="text-gray-600">
                Today, we serve over a million users worldwide, from individual students
                and researchers to major educational institutions and publishing houses.
              </p>
            </div>
            <div className="bg-gradient-to-br from-blue-100 to-blue-50 rounded-xl p-8">
              <Users className="h-16 w-16 text-blue-600 mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Trusted Worldwide</h3>
              <div className="grid grid-cols-2 gap-4">
                {team.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-1">{stat.value}</div>
                    <div className="text-sm text-gray-600">{stat.role}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12 animate-slide-in-right animate-delay-200">
          {values.map((value, index) => (
            <div key={index} className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-8 hover:shadow-2xl transition-all duration-300 transform hover:scale-105 border border-white/30">
              <div className="mb-6 p-3 bg-gradient-to-r from-blue-100 to-purple-100 rounded-2xl w-fit">
                {value.icon}
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">{value.title}</h3>
              <p className="text-gray-600 leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl p-8 md:p-12 mb-12 animate-slide-up animate-delay-300 border border-white/30">
          <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">Why Choose Us?</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="bg-blue-100 rounded-lg p-3 mr-4 flex-shrink-0">
                  <Award className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Industry-Leading Accuracy</h3>
                  <p className="text-gray-600">
                    Our advanced algorithms provide 99.9% accuracy in detecting both
                    direct copying and sophisticated paraphrasing.
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-blue-100 rounded-lg p-3 mr-4 flex-shrink-0">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">User-Friendly Interface</h3>
                  <p className="text-gray-600">
                    Simple, intuitive design makes it easy for anyone to check their
                    content for plagiarism in just a few clicks.
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-blue-100 rounded-lg p-3 mr-4 flex-shrink-0">
                  <Target className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Comprehensive Coverage</h3>
                  <p className="text-gray-600">
                    Access to billions of web pages, academic papers, and published
                    works ensures thorough plagiarism detection.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-start">
                <div className="bg-blue-100 rounded-lg p-3 mr-4 flex-shrink-0">
                  <Heart className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Privacy Protection</h3>
                  <p className="text-gray-600">
                    Your documents are processed securely and never stored or shared.
                    We take your privacy seriously.
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-blue-100 rounded-lg p-3 mr-4 flex-shrink-0">
                  <Mail className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">24/7 Support</h3>
                  <p className="text-gray-600">
                    Our dedicated support team is always available to help you with
                    any questions or technical issues.
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-blue-100 rounded-lg p-3 mr-4 flex-shrink-0">
                  <Award className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Affordable Pricing</h3>
                  <p className="text-gray-600">
                    Flexible plans for individuals, educators, and institutions with
                    transparent pricing and no hidden fees.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 rounded-3xl shadow-2xl p-8 md:p-12 text-white animate-slide-in-left animate-delay-500 border border-white/20">
          <h2 className="text-4xl font-bold mb-8 text-center">Get In Touch</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="bg-white bg-opacity-20 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Mail className="h-8 w-8" />
              </div>
              <h3 className="font-semibold mb-2 text-lg">Email Us</h3>
              <p className="text-blue-100">support@plagiarismchecker.com</p>
            </div>

            <div className="text-center bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="bg-white bg-opacity-20 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Phone className="h-8 w-8" />
              </div>
              <h3 className="font-semibold mb-2 text-lg">Call Us</h3>
              <p className="text-blue-100">+1 (555) 123-4567</p>
            </div>

            <div className="text-center bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="bg-white bg-opacity-20 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <MapPin className="h-8 w-8" />
              </div>
              <h3 className="font-semibold mb-2 text-lg">Visit Us</h3>
              <p className="text-blue-100">123 Innovation Drive, Tech City, TC 12345</p>
            </div>
          </div>
          </div>
        </div>
      </div>
    </div>
  );
}
