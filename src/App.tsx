import React, { useState } from 'react';
import { 
  Search, 
  Shield, 
  Server, 
  Code, 
  Settings, 
  Eye, 
  Lock, 
  Globe,
  Terminal,
  Copy,
  Check,
  ChevronRight,
  ExternalLink,
  AlertTriangle,
  Info,
  Clock
} from 'lucide-react';

interface Step {
  id: string;
  title: string;
  description: string;
  completed: boolean;
}

interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
}

const CodeBlock: React.FC<CodeBlockProps> = ({ code, language = 'bash', filename }) => {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-gray-900 rounded-lg overflow-hidden shadow-lg">
      {filename && (
        <div className="bg-gray-800 px-4 py-2 text-sm text-gray-300 border-b border-gray-700 font-mono">
          {filename}
        </div>
      )}
      <div className="relative">
        <pre className="p-4 text-sm text-gray-100 overflow-x-auto font-mono leading-relaxed">
          <code>{code}</code>
        </pre>
        <button
          onClick={copyToClipboard}
          className="absolute top-3 right-3 p-2 bg-gray-800 hover:bg-gray-700 rounded-md transition-all duration-200 hover:scale-105"
          title="Copy to clipboard"
        >
          {copied ? (
            <Check className="h-4 w-4 text-green-400" />
          ) : (
            <Copy className="h-4 w-4 text-gray-400 hover:text-white" />
          )}
        </button>
      </div>
    </div>
  );
};

function App() {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState(new Set<number>());

  const steps: Step[] = [
    {
      id: 'overview',
      title: 'Understanding SearxNG',
      description: 'Learn about privacy-focused search and why you need your own search engine',
      completed: false
    },
    {
      id: 'server',
      title: 'Server Setup',
      description: 'Set up your cloud server or local environment',
      completed: false
    },
    {
      id: 'docker',
      title: 'Install Docker',
      description: 'Install Docker and Docker Compose for containerized deployment',
      completed: false
    },
    {
      id: 'searx',
      title: 'Deploy SearxNG',
      description: 'Download and configure SearxNG with Docker Compose',
      completed: false
    },
    {
      id: 'configure',
      title: 'Configuration',
      description: 'Customize settings, enable features, and optimize performance',
      completed: false
    },
    {
      id: 'domain',
      title: 'Domain & SSL',
      description: 'Set up your domain name and SSL certificates',
      completed: false
    }
  ];

  const markStepComplete = (stepIndex: number) => {
    setCompletedSteps(prev => new Set([...prev, stepIndex]));
    if (stepIndex === currentStep && stepIndex < steps.length - 1) {
      setCurrentStep(stepIndex + 1);
    }
  };

  const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-lg hover:border-blue-200 transition-all duration-300 group">
      <div className="flex items-center mb-4">
        <div className="p-3 bg-blue-50 rounded-xl text-blue-600 mr-4 group-hover:bg-blue-100 transition-colors duration-300">
          {icon}
        </div>
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      </div>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
  );

  const StepIndicator: React.FC<{ step: number; isActive: boolean; isCompleted: boolean }> = ({ step, isActive, isCompleted }) => (
    <div className="flex items-center">
      <div className={`
        w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold
        ${isCompleted ? 'bg-green-500 text-white shadow-lg' : isActive ? 'bg-blue-500 text-white shadow-lg' : 'bg-gray-200 text-gray-600'}
        transition-all duration-300 hover:scale-105
      `}>
        {isCompleted ? <Check className="h-5 w-5" /> : step + 1}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm shadow-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg">
                <Search className="h-7 w-7 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Build Your Private Search Engine</h1>
                <p className="text-gray-600 mt-1">Complete guide to deploying SearxNG for ultimate privacy</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 text-sm text-gray-600 bg-gray-50 px-4 py-2 rounded-lg">
              <Clock className="h-4 w-4" />
              <span className="font-medium">~100 minutes</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Progress Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-32">
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-200">
                <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                  Progress
                </h3>
                <div className="space-y-6">
                  {steps.map((step, index) => (
                    <div key={step.id} className="flex items-start space-x-4">
                      <StepIndicator 
                        step={index} 
                        isActive={currentStep === index} 
                        isCompleted={completedSteps.has(index)} 
                      />
                      <div className="flex-1 min-w-0">
                        <button
                          onClick={() => setCurrentStep(index)}
                          className={`
                            text-left w-full text-sm font-semibold transition-all duration-200
                            ${currentStep === index ? 'text-blue-600' : completedSteps.has(index) ? 'text-green-600' : 'text-gray-600'}
                            hover:text-blue-600 hover:scale-105
                          `}
                        >
                          {step.title}
                        </button>
                        <p className="text-xs text-gray-500 mt-1 leading-relaxed">{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-8 pt-6 border-t border-gray-200">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">
                      {Math.round((completedSteps.size / steps.length) * 100)}%
                    </div>
                    <div className="text-xs text-gray-500 mt-1">Complete</div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
                      <div 
                        className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${(completedSteps.size / steps.length) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Step 0: Overview */}
            {currentStep === 0 && (
              <div className="space-y-8">
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-gray-200">
                  <div className="flex items-center mb-8">
                    <div className="p-4 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl mr-4">
                      <Shield className="h-10 w-10 text-white" />
                    </div>
                    <div>
                      <h2 className="text-4xl font-bold text-gray-900">Why Build Your Own Search Engine?</h2>
                      <p className="text-gray-600 mt-2 text-lg">Reclaim your privacy with SearxNG - a powerful metasearch engine</p>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-red-50 to-orange-50 border border-red-200 rounded-xl p-6 mb-8">
                    <div className="flex items-start">
                      <AlertTriangle className="h-6 w-6 text-red-500 mr-4 mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="text-lg font-bold text-red-800 mb-2">Your Privacy is at Risk</h4>
                        <p className="text-red-700 leading-relaxed">
                          Google, Microsoft, and other search engines track every query, build detailed profiles, 
                          and sell your data to advertisers. Even "incognito mode" doesn't protect you from this surveillance.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <FeatureCard
                      icon={<Eye className="h-6 w-6" />}
                      title="Random Search Profiles"
                      description="SearxNG generates a new anonymous profile for every search, preventing tracking and profiling across sessions."
                    />
                    <FeatureCard
                      icon={<Lock className="h-6 w-6" />}
                      title="Zero Data Collection"
                      description="No logging, no cookies, no tracking. Your search history stays completely private and secure."
                    />
                    <FeatureCard
                      icon={<Globe className="h-6 w-6" />}
                      title="Multiple Sources"
                      description="Aggregates results from Google, Bing, DuckDuckGo, and 70+ other search engines simultaneously."
                    />
                    <FeatureCard
                      icon={<Server className="h-6 w-6" />}
                      title="Your Infrastructure"
                      description="Deploy on your own server for complete control and ultimate privacy protection."
                    />
                  </div>

                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-6 mb-8">
                    <div className="flex items-start">
                      <Info className="h-6 w-6 text-blue-500 mr-4 mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="text-lg font-bold text-blue-800 mb-2">What You'll Learn</h4>
                        <p className="text-blue-700 leading-relaxed">
                          Set up SearxNG using Docker, configure privacy settings, enable SSL certificates, 
                          and customize your search experience. Works on cloud servers, home labs, or your local machine.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl p-6">
                    <h4 className="text-lg font-bold text-green-800 mb-4">Key Benefits</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-center text-green-700">
                        <Check className="h-5 w-5 mr-3 text-green-500" />
                        <span>No ads or tracking</span>
                      </div>
                      <div className="flex items-center text-green-700">
                        <Check className="h-5 w-5 mr-3 text-green-500" />
                        <span>Aggregated search results</span>
                      </div>
                      <div className="flex items-center text-green-700">
                        <Check className="h-5 w-5 mr-3 text-green-500" />
                        <span>Complete anonymity</span>
                      </div>
                      <div className="flex items-center text-green-700">
                        <Check className="h-5 w-5 mr-3 text-green-500" />
                        <span>Open source & customizable</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end mt-8">
                    <button
                      onClick={() => markStepComplete(0)}
                      className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-200 flex items-center shadow-lg hover:shadow-xl hover:scale-105"
                    >
                      Get Started
                      <ChevronRight className="h-5 w-5 ml-2" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Step 1: Server Setup */}
            {currentStep === 1 && (
              <div className="space-y-8">
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-gray-200">
                  <div className="flex items-center mb-8">
                    <div className="p-4 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl mr-4">
                      <Server className="h-10 w-10 text-white" />
                    </div>
                    <div>
                      <h2 className="text-4xl font-bold text-gray-900">Server Setup</h2>
                      <p className="text-gray-600 mt-2 text-lg">Choose your deployment environment</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                    <div className="border-2 border-blue-200 rounded-xl p-6 hover:shadow-lg hover:border-blue-300 transition-all duration-300 bg-gradient-to-br from-blue-50 to-indigo-50">
                      <div className="flex items-center mb-4">
                        <Globe className="h-6 w-6 text-blue-600 mr-3" />
                        <h3 className="text-xl font-bold text-gray-900">Cloud Server (Recommended)</h3>
                      </div>
                      <ul className="text-gray-700 space-y-3 mb-6">
                        <li className="flex items-center"><Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />Maximum privacy protection</li>
                        <li className="flex items-center"><Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />Hides your real IP address</li>
                        <li className="flex items-center"><Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />24/7 availability</li>
                        <li className="flex items-center"><Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />SSL certificates included</li>
                      </ul>
                      <div className="bg-blue-100 rounded-lg p-3">
                        <p className="text-sm text-blue-800 font-medium">Cost: ~$5/month for basic VPS</p>
                      </div>
                    </div>

                    <div className="border-2 border-green-200 rounded-xl p-6 hover:shadow-lg hover:border-green-300 transition-all duration-300 bg-gradient-to-br from-green-50 to-emerald-50">
                      <div className="flex items-center mb-4">
                        <Server className="h-6 w-6 text-green-600 mr-3" />
                        <h3 className="text-xl font-bold text-gray-900">Local/Home Setup</h3>
                      </div>
                      <ul className="text-gray-700 space-y-3 mb-6">
                        <li className="flex items-center"><Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />Complete local control</li>
                        <li className="flex items-center"><Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />No ongoing costs</li>
                        <li className="flex items-center"><Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />Works on Raspberry Pi</li>
                        <li className="flex items-center"><AlertTriangle className="h-5 w-5 text-yellow-500 mr-3 flex-shrink-0" />Uses your IP address</li>
                      </ul>
                      <div className="bg-green-100 rounded-lg p-3">
                        <p className="text-sm text-green-800 font-medium">Hardware: Any machine with Docker support</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-8">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                        <div className="w-3 h-3 bg-blue-500 rounded-full mr-3"></div>
                        Cloud Server Setup (Ubuntu 20.04)
                      </h3>
                      
                      <div className="space-y-6">
                        <div className="bg-gray-50 rounded-xl p-6">
                          <h4 className="font-bold text-gray-900 mb-3 text-lg">1. Create your server</h4>
                          <p className="text-gray-600 mb-4 leading-relaxed">Choose a cloud provider (Linode, DigitalOcean, AWS, Vultr, etc.) and create an Ubuntu 20.04 server with at least 1GB RAM.</p>
                          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                            <p className="text-sm text-blue-700"><strong>Recommended specs:</strong> 1GB RAM, 1 CPU, 25GB storage</p>
                          </div>
                        </div>

                        <div className="bg-gray-50 rounded-xl p-6">
                          <h4 className="font-bold text-gray-900 mb-3 text-lg">2. Connect via SSH</h4>
                          <p className="text-gray-600 mb-4">Use your server's IP address to connect:</p>
                          <CodeBlock 
                            code="ssh root@YOUR_SERVER_IP"
                            language="bash"
                          />
                        </div>

                        <div className="bg-gray-50 rounded-xl p-6">
                          <h4 className="font-bold text-gray-900 mb-3 text-lg">3. Update the system</h4>
                          <p className="text-gray-600 mb-4">Always start with system updates for security:</p>
                          <CodeBlock 
                            code={`sudo apt update
sudo apt upgrade -y`}
                            language="bash"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between mt-8">
                    <button
                      onClick={() => setCurrentStep(0)}
                      className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-6 py-3 rounded-xl font-semibold transition-all duration-200 hover:scale-105"
                    >
                      Previous
                    </button>
                    <button
                      onClick={() => markStepComplete(1)}
                      className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-200 flex items-center shadow-lg hover:shadow-xl hover:scale-105"
                    >
                      Continue
                      <ChevronRight className="h-5 w-5 ml-2" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Docker Installation */}
            {currentStep === 2 && (
              <div className="space-y-8">
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-gray-200">
                  <div className="flex items-center mb-8">
                    <div className="p-4 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-2xl mr-4">
                      <Terminal className="h-10 w-10 text-white" />
                    </div>
                    <div>
                      <h2 className="text-4xl font-bold text-gray-900">Install Docker</h2>
                      <p className="text-gray-600 mt-2 text-lg">Set up containerized deployment environment</p>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-6 mb-8">
                    <div className="flex items-start">
                      <Info className="h-6 w-6 text-blue-500 mr-4 mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="text-lg font-bold text-blue-800 mb-2">Why Docker?</h4>
                        <p className="text-blue-700 leading-relaxed">
                          Docker ensures consistent deployment across different environments and makes updates simple. 
                          SearxNG will run in isolated containers with all dependencies included, making it incredibly easy to manage.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-8">
                    <div className="bg-gray-50 rounded-xl p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                        <div className="w-2 h-2 bg-indigo-500 rounded-full mr-3"></div>
                        Install Docker
                      </h3>
                      <p className="text-gray-600 mb-4">Install Docker engine for container management:</p>
                      <CodeBlock 
                        code="sudo apt install docker.io -y"
                        language="bash"
                      />
                    </div>

                    <div className="bg-gray-50 rounded-xl p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                        <div className="w-2 h-2 bg-indigo-500 rounded-full mr-3"></div>
                        Install Docker Compose
                      </h3>
                      <p className="text-gray-600 mb-4">Docker Compose manages multi-container applications:</p>
                      <CodeBlock 
                        code="sudo apt install docker-compose -y"
                        language="bash"
                      />
                    </div>

                    <div className="bg-gray-50 rounded-xl p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                        Verify Installation
                      </h3>
                      <p className="text-gray-600 mb-4">Check that everything installed correctly:</p>
                      <CodeBlock 
                        code={`docker --version
docker-compose --version`}
                        language="bash"
                      />
                    </div>

                    <div className="bg-gray-50 rounded-xl p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                        <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
                        Install Git (if needed)
                      </h3>
                      <p className="text-gray-600 mb-4">Git is required to download SearxNG:</p>
                      <CodeBlock 
                        code="sudo apt install git -y"
                        language="bash"
                      />
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl p-6 mt-8">
                    <div className="flex items-start">
                      <Check className="h-6 w-6 text-green-500 mr-4 mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="text-lg font-bold text-green-800 mb-2">Ready for Deployment</h4>
                        <p className="text-green-700 leading-relaxed">
                          Your server is now ready for SearxNG deployment. Docker will handle all the complex 
                          containerization and networking automatically. The next step will be surprisingly easy!
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between mt-8">
                    <button
                      onClick={() => setCurrentStep(1)}
                      className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-6 py-3 rounded-xl font-semibold transition-all duration-200 hover:scale-105"
                    >
                      Previous
                    </button>
                    <button
                      onClick={() => markStepComplete(2)}
                      className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-200 flex items-center shadow-lg hover:shadow-xl hover:scale-105"
                    >
                      Continue
                      <ChevronRight className="h-5 w-5 ml-2" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Deploy SearxNG */}
            {currentStep === 3 && (
              <div className="space-y-8">
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-gray-200">
                  <div className="flex items-center mb-8">
                    <div className="p-4 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl mr-4">
                      <Code className="h-10 w-10 text-white" />
                    </div>
                    <div>
                      <h2 className="text-4xl font-bold text-gray-900">Deploy SearxNG</h2>
                      <p className="text-gray-600 mt-2 text-lg">Download and launch your private search engine</p>
                    </div>
                  </div>

                  <div className="space-y-8">
                    <div className="bg-gray-50 rounded-xl p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                        <span className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">1</span>
                        Navigate to Installation Directory
                      </h3>
                      <p className="text-gray-600 mb-4">Move to a system directory for the installation:</p>
                      <CodeBlock 
                        code="cd /usr/local"
                        language="bash"
                      />
                    </div>

                    <div className="bg-gray-50 rounded-xl p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                        <span className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">2</span>
                        Clone SearxNG Repository
                      </h3>
                      <p className="text-gray-600 mb-4">Download the official SearxNG Docker setup:</p>
                      <CodeBlock 
                        code="sudo git clone https://github.com/searxng/searxng-docker.git"
                        language="bash"
                      />
                    </div>

                    <div className="bg-gray-50 rounded-xl p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                        <span className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">3</span>
                        Enter Project Directory
                      </h3>
                      <p className="text-gray-600 mb-4">Navigate into the downloaded project:</p>
                      <CodeBlock 
                        code="cd searxng-docker"
                        language="bash"
                      />
                    </div>

                    <div className="bg-gray-50 rounded-xl p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                        <span className="bg-orange-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">4</span>
                        Generate Secret Key
                      </h3>
                      <p className="text-gray-600 mb-4">Create a unique encryption key for your instance:</p>
                      <CodeBlock 
                        code="sed -i 's|ultrasecretkey|'$(openssl rand -hex 32)'|g' searxng/settings.yml"
                        language="bash"
                      />
                      <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mt-4">
                        <p className="text-sm text-orange-700">
                          <strong>Important:</strong> This command replaces the default secret key with a randomly generated one for security.
                        </p>
                      </div>
                    </div>

                    <div className="bg-gray-50 rounded-xl p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                        <span className="bg-green-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">5</span>
                        Launch SearxNG
                      </h3>
                      <p className="text-gray-600 mb-4">Deploy all containers with a single command:</p>
                      <CodeBlock 
                        code="sudo docker-compose up -d"
                        language="bash"
                      />
                      <div className="bg-green-50 border border-green-200 rounded-lg p-4 mt-4">
                        <p className="text-sm text-green-700">
                          The <code className="bg-green-100 px-1 rounded">-d</code> flag runs containers in the background (daemon mode).
                        </p>
                      </div>
                    </div>

                    <div className="bg-gray-50 rounded-xl p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                        <span className="bg-purple-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">6</span>
                        Verify Deployment
                      </h3>
                      <p className="text-gray-600 mb-4">Check that all containers are running:</p>
                      <CodeBlock 
                        code="sudo docker ps"
                        language="bash"
                      />
                      <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mt-4">
                        <p className="text-sm text-purple-700">
                          You should see three running containers: <strong>caddy</strong> (web server), <strong>searxng</strong> (search engine), and <strong>redis</strong> (caching).
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl p-6 mt-8">
                    <div className="flex items-start">
                      <Check className="h-6 w-6 text-green-500 mr-4 mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="text-lg font-bold text-green-800 mb-2">🎉 SearxNG is Live!</h4>
                        <p className="text-green-700 leading-relaxed mb-4">
                          Your private search engine is now running! You can access it at:
                        </p>
                        <div className="bg-green-100 rounded-lg p-3">
                          <p className="text-sm text-green-800 font-mono">
                            • Local access: <strong>http://localhost</strong><br/>
                            • Server access: <strong>http://YOUR_SERVER_IP</strong>
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between mt-8">
                    <button
                      onClick={() => setCurrentStep(2)}
                      className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-6 py-3 rounded-xl font-semibold transition-all duration-200 hover:scale-105"
                    >
                      Previous
                    </button>
                    <button
                      onClick={() => markStepComplete(3)}
                      className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-200 flex items-center shadow-lg hover:shadow-xl hover:scale-105"
                    >
                      Continue
                      <ChevronRight className="h-5 w-5 ml-2" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Configuration */}
            {currentStep === 4 && (
              <div className="space-y-8">
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-gray-200">
                  <div className="flex items-center mb-8">
                    <div className="p-4 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl mr-4">
                      <Settings className="h-10 w-10 text-white" />
                    </div>
                    <div>
                      <h2 className="text-4xl font-bold text-gray-900">Configuration & Customization</h2>
                      <p className="text-gray-600 mt-2 text-lg">Optimize your search engine for maximum privacy and performance</p>
                    </div>
                  </div>

                  <div className="space-y-8">
                    <div className="bg-gray-50 rounded-xl p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                        <Settings className="h-5 w-5 text-orange-500 mr-3" />
                        Edit Configuration File
                      </h3>
                      <p className="text-gray-600 mb-4">Open the main settings file for customization:</p>
                      <CodeBlock 
                        code="sudo nano searxng/settings.yml"
                        language="bash"
                      />
                    </div>

                    <div className="bg-gray-50 rounded-xl p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                        <Code className="h-5 w-5 text-blue-500 mr-3" />
                        Essential Settings
                      </h3>
                      <p className="text-gray-600 mb-4">Add these configurations to customize your search engine:</p>
                      <CodeBlock 
                        filename="searxng/settings.yml"
                        code={`# General configuration
general:
  instance_name: "My Private Search"
  enable_metrics: true

# Server configuration  
server:
  method: "GET"  # Fixes back button issues
  image_proxy: true

# Search configuration
search:
  safe_search: 2  # 0=off, 1=moderate, 2=strict
  autocomplete: "duckduckgo"
  formats:
    - html
    - json

# Enable additional engines
engines:
  - name: google
    disabled: false
  - name: bing  
    disabled: false
  - name: duckduckgo
    disabled: false`}
                        language="yaml"
                      />
                    </div>

                    <div className="bg-gray-50 rounded-xl p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                        <Terminal className="h-5 w-5 text-green-500 mr-3" />
                        Apply Changes
                      </h3>
                      <p className="text-gray-600 mb-4">Restart containers to apply new settings:</p>
                      <CodeBlock 
                        code={`sudo docker-compose down
sudo docker-compose up -d`}
                        language="bash"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-xl p-6">
                        <h4 className="font-bold text-blue-900 mb-4 flex items-center">
                          <Shield className="h-5 w-5 mr-2" />
                          Privacy Features
                        </h4>
                        <ul className="text-sm text-blue-800 space-y-2">
                          <li className="flex items-center">
                            <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                            No logging or tracking
                          </li>
                          <li className="flex items-center">
                            <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                            Random user profiles
                          </li>
                          <li className="flex items-center">
                            <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                            Image proxy protection
                          </li>
                          <li className="flex items-center">
                            <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                            Safe search filtering
                          </li>
                        </ul>
                      </div>
                      
                      <div className="bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-xl p-6">
                        <h4 className="font-bold text-green-900 mb-4 flex items-center">
                          <Server className="h-5 w-5 mr-2" />
                          Performance
                        </h4>
                        <ul className="text-sm text-green-800 space-y-2">
                          <li className="flex items-center">
                            <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                            Redis caching enabled
                          </li>
                          <li className="flex items-center">
                            <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                            Multiple search engines
                          </li>
                          <li className="flex items-center">
                            <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                            Fast result aggregation
                          </li>
                          <li className="flex items-center">
                            <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                            Metrics and monitoring
                          </li>
                        </ul>
                      </div>
                    </div>

                    <div className="bg-gradient-to-r from-purple-50 to-indigo-50 border border-purple-200 rounded-xl p-6">
                      <h4 className="text-lg font-bold text-purple-800 mb-4">Advanced Configuration Options</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-purple-700">
                        <div>
                          <h5 className="font-semibold mb-2">Search Engines</h5>
                          <p>Enable/disable 70+ search engines including Google, Bing, DuckDuckGo, Startpage, and more.</p>
                        </div>
                        <div>
                          <h5 className="font-semibold mb-2">Custom Themes</h5>
                          <p>Choose from multiple themes or create your own custom CSS styling.</p>
                        </div>
                        <div>
                          <h5 className="font-semibold mb-2">API Access</h5>
                          <p>Enable JSON API for programmatic access to search results.</p>
                        </div>
                        <div>
                          <h5 className="font-semibold mb-2">Proxy Support</h5>
                          <p>Configure Tor or HTTP proxies for additional anonymity layers.</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between mt-8">
                    <button
                      onClick={() => setCurrentStep(3)}
                      className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-6 py-3 rounded-xl font-semibold transition-all duration-200 hover:scale-105"
                    >
                      Previous
                    </button>
                    <button
                      onClick={() => markStepComplete(4)}
                      className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-200 flex items-center shadow-lg hover:shadow-xl hover:scale-105"
                    >
                      Continue
                      <ChevronRight className="h-5 w-5 ml-2" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Step 5: Domain & SSL */}
            {currentStep === 5 && (
              <div className="space-y-8">
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-gray-200">
                  <div className="flex items-center mb-8">
                    <div className="p-4 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl mr-4">
                      <Globe className="h-10 w-10 text-white" />
                    </div>
                    <div>
                      <h2 className="text-4xl font-bold text-gray-900">Domain Setup & SSL</h2>
                      <p className="text-gray-600 mt-2 text-lg">Configure your custom domain with automatic SSL certificates</p>
                    </div>
                  </div>

                  <div className="space-y-8">
                    <div className="bg-gray-50 rounded-xl p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                        <span className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">1</span>
                        Configure Environment Variables
                      </h3>
                      <p className="text-gray-600 mb-4">Edit the environment file to add your domain:</p>
                      <CodeBlock 
                        code="sudo nano .env"
                        language="bash"
                      />
                      <div className="mt-4">
                        <p className="text-gray-600 mb-2">Uncomment and edit these lines:</p>
                        <CodeBlock 
                          filename=".env"
                          code={`# Uncomment and edit these lines
SEARXNG_HOSTNAME=search.yourdomain.com
LETSENCRYPT_EMAIL=you@yourdomain.com`}
                          language="bash"
                        />
                      </div>
                    </div>

                    <div className="bg-gray-50 rounded-xl p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                        <span className="bg-purple-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">2</span>
                        Set DNS Records
                      </h3>
                      <p className="text-gray-600 mb-4">Point your domain to your server in your DNS provider:</p>
                      <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <h5 className="font-semibold text-purple-900 mb-2">DNS Record Settings</h5>
                            <ul className="text-sm text-purple-800 space-y-2">
                              <li><strong>Type:</strong> A Record</li>
                              <li><strong>Name:</strong> search (or your subdomain)</li>
                              <li><strong>Value:</strong> YOUR_SERVER_IP</li>
                              <li><strong>TTL:</strong> 300 (or automatic)</li>
                            </ul>
                          </div>
                          <div>
                            <h5 className="font-semibold text-purple-900 mb-2">Popular DNS Providers</h5>
                            <ul className="text-sm text-purple-800 space-y-1">
                              <li>• Cloudflare</li>
                              <li>• Namecheap</li>
                              <li>• GoDaddy</li>
                              <li>• Google Domains</li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-gray-50 rounded-xl p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                        <span className="bg-green-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">3</span>
                        Restart with SSL
                      </h3>
                      <p className="text-gray-600 mb-4">Restart the containers to apply domain settings:</p>
                      <CodeBlock 
                        code={`sudo docker-compose down
sudo docker-compose up -d`}
                        language="bash"
                      />
                      <div className="bg-green-50 border border-green-200 rounded-lg p-4 mt-4">
                        <p className="text-sm text-green-700">
                          <strong>Magic happens here:</strong> Caddy will automatically request and configure SSL certificates from Let's Encrypt!
                        </p>
                      </div>
                    </div>

                    <div className="bg-gray-50 rounded-xl p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                        <span className="bg-orange-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">4</span>
                        Verify SSL Certificate
                      </h3>
                      <p className="text-gray-600 mb-4">Test that your search engine is accessible via HTTPS:</p>
                      <CodeBlock 
                        code="curl -I https://search.yourdomain.com"
                        language="bash"
                      />
                      <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mt-4">
                        <p className="text-sm text-orange-700">
                          You should see a <code className="bg-orange-100 px-1 rounded">200 OK</code> response with SSL certificate information.
                        </p>
                      </div>
                    </div>

                    <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-300 rounded-2xl p-8">
                      <div className="flex items-start">
                        <div className="p-3 bg-green-500 rounded-full mr-4 flex-shrink-0">
                          <Check className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <h4 className="text-2xl font-bold text-green-800 mb-3">🎉 Congratulations!</h4>
                          <p className="text-green-700 leading-relaxed mb-4 text-lg">
                            Your private search engine is now fully deployed and secured with:
                          </p>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <ul className="text-sm text-green-700 space-y-2">
                              <li className="flex items-center">
                                <Check className="h-4 w-4 text-green-500 mr-2" />
                                Complete privacy protection
                              </li>
                              <li className="flex items-center">
                                <Check className="h-4 w-4 text-green-500 mr-2" />
                                SSL encryption (HTTPS)
                              </li>
                              <li className="flex items-center">
                                <Check className="h-4 w-4 text-green-500 mr-2" />
                                Custom domain name
                              </li>
                            </ul>
                            <ul className="text-sm text-green-700 space-y-2">
                              <li className="flex items-center">
                                <Check className="h-4 w-4 text-green-500 mr-2" />
                                70+ search engines
                              </li>
                              <li className="flex items-center">
                                <Check className="h-4 w-4 text-green-500 mr-2" />
                                No tracking or logging
                              </li>
                              <li className="flex items-center">
                                <Check className="h-4 w-4 text-green-500 mr-2" />
                                Automatic updates
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-xl p-6">
                        <h4 className="font-bold text-blue-900 mb-4 flex items-center">
                          <Terminal className="h-5 w-5 mr-2" />
                          Management Commands
                        </h4>
                        <div className="space-y-3">
                          <div>
                            <p className="text-xs text-blue-700 mb-1">View logs:</p>
                            <CodeBlock code="sudo docker-compose logs" />
                          </div>
                          <div>
                            <p className="text-xs text-blue-700 mb-1">Restart services:</p>
                            <CodeBlock code="sudo docker-compose restart" />
                          </div>
                          <div>
                            <p className="text-xs text-blue-700 mb-1">Stop everything:</p>
                            <CodeBlock code="sudo docker-compose down" />
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200 rounded-xl p-6">
                        <h4 className="font-bold text-purple-900 mb-4 flex items-center">
                          <Settings className="h-5 w-5 mr-2" />
                          Additional Features
                        </h4>
                        <ul className="text-sm text-purple-800 space-y-2">
                          <li className="flex items-center">
                            <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
                            View stats at /stats
                          </li>
                          <li className="flex items-center">
                            <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
                            JSON API available
                          </li>
                          <li className="flex items-center">
                            <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
                            Add custom engines
                          </li>
                          <li className="flex items-center">
                            <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
                            Configure themes
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between mt-8">
                    <button
                      onClick={() => setCurrentStep(4)}
                      className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-6 py-3 rounded-xl font-semibold transition-all duration-200 hover:scale-105"
                    >
                      Previous
                    </button>
                    <button
                      onClick={() => markStepComplete(5)}
                      className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-200 flex items-center shadow-lg hover:shadow-xl hover:scale-105"
                    >
                      Complete Setup!
                      <Check className="h-5 w-5 ml-2" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-16 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center mb-6">
                <div className="p-3 bg-blue-600 rounded-xl mr-4">
                  <Search className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold">Private Search Engine</h3>
              </div>
              <p className="text-gray-300 leading-relaxed mb-6">
                Take control of your privacy with SearxNG. This tutorial helps you deploy your own private, 
                secure search engine that protects your data and gives you complete control over your search experience.
              </p>
              <div className="flex space-x-4">
                <div className="bg-gray-800 rounded-lg px-4 py-2">
                  <div className="text-sm text-gray-400">Total Steps</div>
                  <div className="text-xl font-bold text-blue-400">6</div>
                </div>
                <div className="bg-gray-800 rounded-lg px-4 py-2">
                  <div className="text-sm text-gray-400">Est. Time</div>
                  <div className="text-xl font-bold text-green-400">100 min</div>
                </div>
                <div className="bg-gray-800 rounded-lg px-4 py-2">
                  <div className="text-sm text-gray-400">Difficulty</div>
                  <div className="text-xl font-bold text-yellow-400">Moderate</div>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-bold mb-6">Resources</h3>
              <ul className="space-y-3 text-gray-300">
                <li>
                  <a href="https://docs.searxng.org/" className="hover:text-white transition-colors duration-200 flex items-center group">
                    SearxNG Documentation 
                    <ExternalLink className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                  </a>
                </li>
                <li>
                  <a href="https://github.com/searxng/searxng" className="hover:text-white transition-colors duration-200 flex items-center group">
                    GitHub Repository 
                    <ExternalLink className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                  </a>
                </li>
                <li>
                  <a href="https://docs.docker.com/" className="hover:text-white transition-colors duration-200 flex items-center group">
                    Docker Documentation 
                    <ExternalLink className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                  </a>
                </li>
                <li>
                  <a href="https://github.com/searxng/searxng-docker" className="hover:text-white transition-colors duration-200 flex items-center group">
                    SearxNG Docker Setup 
                    <ExternalLink className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                  </a>
                </li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-bold mb-6">Privacy Benefits</h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-center">
                  <Check className="h-4 w-4 text-green-400 mr-3 flex-shrink-0" />
                  No data collection
                </li>
                <li className="flex items-center">
                  <Check className="h-4 w-4 text-green-400 mr-3 flex-shrink-0" />
                  Anonymous search profiles
                </li>
                <li className="flex items-center">
                  <Check className="h-4 w-4 text-green-400 mr-3 flex-shrink-0" />
                  Open source code
                </li>
                <li className="flex items-center">
                  <Check className="h-4 w-4 text-green-400 mr-3 flex-shrink-0" />
                  Self-hosted infrastructure
                </li>
                <li className="flex items-center">
                  <Check className="h-4 w-4 text-green-400 mr-3 flex-shrink-0" />
                  SSL encryption
                </li>
                <li className="flex items-center">
                  <Check className="h-4 w-4 text-green-400 mr-3 flex-shrink-0" />
                  No advertising
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-12 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-gray-400 text-sm">
                This tutorial is for educational purposes. Always follow your local laws and the terms of service of search engines you query.
              </p>
              <p className="text-gray-400 text-sm mt-4 md:mt-0">
               Tutorial Made by SHYAM.,
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;