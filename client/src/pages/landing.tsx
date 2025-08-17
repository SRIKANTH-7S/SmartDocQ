import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  ArrowRight, 
  Zap, 
  FileText, 
  MessageSquare, 
  Upload, 
  Send,
  Star,
  Mail,
  Phone,
  MapPin,
  Check,
  Play,
  User,
  Bot
} from "lucide-react";
import FileUpload from "@/components/file-upload";

interface Message {
  id: string;
  type: "user" | "bot";
  content: string;
  timestamp: Date;
}

export default function Landing() {
  const [activeTab, setActiveTab] = useState<"documentation" | "copilot">("documentation");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "user",
      content: "How do I authenticate with the API?",
      timestamp: new Date(Date.now() - 60000),
    },
    {
      id: "2",
      type: "bot",
      content: "Based on your API documentation, authentication requires an API key in the Authorization header. Here's the format: `Authorization: Bearer YOUR_API_KEY`",
      timestamp: new Date(Date.now() - 30000),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: inputValue,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, newMessage]);
    setInputValue("");

    // Simulate bot response
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: "bot",
        content: "I'm analyzing your document to provide the best answer. This is a demo response showing how SmartDocQ processes your questions.",
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, botResponse]);
    }, 1000);
  };

  const handleFileSelect = (file: File) => {
    setUploadedFile(file);
    console.log("File uploaded:", file.name);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center px-4 py-2 mb-8 bg-card-bg/50 border border-primary-blue/30 rounded-full">
            <Zap className="text-primary-blue mr-2 h-4 w-4" />
            <span className="text-primary-blue text-sm font-medium">AI-Powered Documentation</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            SmartDocQ
            <br />
            <span className="text-primary-blue">Your AI Assistant for</span>
            <br />
            Smarter Document Q&A
          </h1>

          <p className="text-xl text-text-secondary mb-12 max-w-2xl mx-auto">
            Transforming document search into a smart, interactive experience. Get instant answers, prepare for interviews, and unlock the power of your documents.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              className="bg-primary-blue hover:bg-blue-600 px-8 py-4 text-lg font-semibold transition-all transform hover:scale-105"
              onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
              data-testid="button-get-started"
            >
              Get Started Free <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-border-color hover:border-text-secondary px-8 py-4 text-lg font-semibold transition-colors"
              onClick={() => document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })}
              data-testid="button-watch-demo"
            >
              Watch Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-card-bg/20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Try Our Features</h2>
            <p className="text-xl text-text-secondary">Experience the power of AI-driven document analysis</p>
          </div>

          {/* Feature Tabs */}
          <div className="flex justify-center mb-8">
            <div className="flex bg-card-bg rounded-xl p-1">
              <Button
                variant={activeTab === "documentation" ? "default" : "ghost"}
                onClick={() => setActiveTab("documentation")}
                className={`px-6 py-3 ${activeTab === "documentation" ? "bg-primary-blue" : ""}`}
                data-testid="tab-documentation"
              >
                <FileText className="mr-2 h-4 w-4" />
                Smart Documentation
              </Button>
              <Button
                variant={activeTab === "copilot" ? "default" : "ghost"}
                onClick={() => setActiveTab("copilot")}
                className={`px-6 py-3 ${activeTab === "copilot" ? "bg-primary-blue" : ""}`}
                data-testid="tab-copilot"
              >
                <MessageSquare className="mr-2 h-4 w-4" />
                Interview Copilot
              </Button>
            </div>
          </div>

          {/* Feature Content */}
          <div className="grid md:grid-cols-2 gap-8">
            {activeTab === "documentation" ? (
              <>
                {/* Documentation Features */}
                <div className="bg-card-bg p-6 rounded-2xl border border-border-color">
                  <h3 className="text-2xl font-bold mb-4">Smart Documentation</h3>
                  <p className="text-text-secondary mb-6">
                    Upload any document and get intelligent, contextual answers instantly.
                  </p>
                  
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-center text-sm">
                      <Check className="text-accent-blue mr-3 h-4 w-4" />
                      Support for PDF, DOCX, TXT, and more
                    </li>
                    <li className="flex items-center text-sm">
                      <Check className="text-accent-blue mr-3 h-4 w-4" />
                      AI-powered content understanding
                    </li>
                    <li className="flex items-center text-sm">
                      <Check className="text-accent-blue mr-3 h-4 w-4" />
                      Real-time Q&A interface
                    </li>
                  </ul>
                </div>

                {/* Live Chat Demo */}
                <div className="bg-card-bg rounded-2xl border border-border-color overflow-hidden">
                  <div className="p-4 border-b border-border-color">
                    <h4 className="font-semibold">Live Demo - Ask Questions</h4>
                  </div>
                  
                  {/* Chat Messages */}
                  <div className="h-64 p-4 overflow-y-auto">
                    <div className="space-y-4">
                      {messages.map((message) => (
                        <div key={message.id} className="flex items-start space-x-3" data-testid={`demo-message-${message.type}`}>
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                            message.type === "user" 
                              ? "bg-text-secondary" 
                              : "bg-primary-blue"
                          }`}>
                            {message.type === "user" ? (
                              <User className="text-primary-bg h-3 w-3" />
                            ) : (
                              <Bot className="text-white h-3 w-3" />
                            )}
                          </div>
                          <div className={`p-3 rounded-lg max-w-xs text-sm ${
                            message.type === "user" 
                              ? "bg-border-color/30" 
                              : "bg-primary-blue/20"
                          }`}>
                            <p>{message.content}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Chat Input */}
                  <div className="p-4 border-t border-border-color">
                    <div className="flex items-center space-x-2">
                      <Input
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                        placeholder="Try asking about API authentication..."
                        className="flex-1 bg-primary-bg border-border-color text-sm"
                        data-testid="demo-input-chat"
                      />
                      <Button
                        onClick={handleSendMessage}
                        size="sm"
                        className="bg-primary-blue hover:bg-blue-600"
                        data-testid="demo-button-send"
                      >
                        <Send className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <>
                {/* Copilot Features */}
                <div className="bg-card-bg p-6 rounded-2xl border border-border-color">
                  <h3 className="text-2xl font-bold mb-4">Interview Copilot</h3>
                  <p className="text-text-secondary mb-6">
                    Generate intelligent interview questions from any document or resume.
                  </p>
                  
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-center text-sm">
                      <Check className="text-accent-blue mr-3 h-4 w-4" />
                      Auto-generate relevant questions
                    </li>
                    <li className="flex items-center text-sm">
                      <Check className="text-accent-blue mr-3 h-4 w-4" />
                      Customizable question difficulty
                    </li>
                    <li className="flex items-center text-sm">
                      <Check className="text-accent-blue mr-3 h-4 w-4" />
                      Interview flow optimization
                    </li>
                  </ul>
                </div>

                {/* File Upload Demo */}
                <div className="bg-card-bg p-6 rounded-2xl border border-border-color">
                  <h4 className="font-semibold mb-4">Try Upload Demo</h4>
                  <FileUpload
                    onFileSelect={handleFileSelect}
                    acceptedTypes=".pdf,.docx,.txt"
                    maxSize={5}
                    className=""
                  />
                  
                  {uploadedFile && (
                    <div className="mt-4 p-4 bg-primary-blue/10 rounded-lg">
                      <p className="text-sm text-primary-blue font-medium mb-2">Sample Generated Questions:</p>
                      <div className="space-y-2 text-sm">
                        <p className="text-text-secondary">• Tell me about your experience with React development</p>
                        <p className="text-text-secondary">• How do you handle state management in complex applications?</p>
                        <p className="text-text-secondary">• Describe a challenging project you've worked on recently</p>
                      </div>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section id="demo" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">See How It Works</h2>
          <p className="text-xl text-text-secondary mb-12">
            Watch our step-by-step demo to understand how SmartDocQ transforms your document workflow
          </p>
          
          <div className="bg-card-bg rounded-2xl p-8 border border-border-color">
            <div className="aspect-video bg-primary-bg rounded-xl flex items-center justify-center mb-6">
              <div className="text-center">
                <div className="w-20 h-20 bg-primary-blue/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Play className="text-primary-blue h-10 w-10 ml-1" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Demo Video</h3>
                <p className="text-text-secondary">Coming Soon - Interactive Demo</p>
              </div>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6 text-left">
              <div className="space-y-2">
                <div className="w-8 h-8 bg-primary-blue rounded-full flex items-center justify-center text-sm font-bold">1</div>
                <h4 className="font-semibold">Upload Document</h4>
                <p className="text-sm text-text-secondary">Simply drag and drop your PDF, DOCX, or TXT file</p>
              </div>
              <div className="space-y-2">
                <div className="w-8 h-8 bg-primary-blue rounded-full flex items-center justify-center text-sm font-bold">2</div>
                <h4 className="font-semibold">Ask Questions</h4>
                <p className="text-sm text-text-secondary">Type your questions in natural language</p>
              </div>
              <div className="space-y-2">
                <div className="w-8 h-8 bg-primary-blue rounded-full flex items-center justify-center text-sm font-bold">3</div>
                <h4 className="font-semibold">Get Answers</h4>
                <p className="text-sm text-text-secondary">Receive instant, contextual responses from AI</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card-bg/20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Users Say</h2>
            <p className="text-xl text-text-secondary">Trusted by professionals worldwide</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="bg-card-bg border-border-color">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="text-yellow-400 h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="text-text-secondary mb-4">
                  "SmartDocQ has revolutionized how I handle technical documentation. The AI responses are incredibly accurate and save me hours of manual searching."
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-primary-blue rounded-full flex items-center justify-center mr-3">
                    <span className="text-white font-semibold">SJ</span>
                  </div>
                  <div>
                    <p className="font-semibold">Sarah Johnson</p>
                    <p className="text-sm text-text-secondary">Senior Developer</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card-bg border-border-color">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="text-yellow-400 h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="text-text-secondary mb-4">
                  "The Interview Copilot feature is a game-changer for HR. It generates thoughtful questions that help us assess candidates more effectively."
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-accent-blue rounded-full flex items-center justify-center mr-3">
                    <span className="text-white font-semibold">MC</span>
                  </div>
                  <div>
                    <p className="font-semibold">Michael Chen</p>
                    <p className="text-sm text-text-secondary">HR Manager</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card-bg border-border-color">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="text-yellow-400 h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="text-text-secondary mb-4">
                  "As a researcher, I deal with hundreds of documents daily. SmartDocQ makes it effortless to extract key information and insights."
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-primary-blue rounded-full flex items-center justify-center mr-3">
                    <span className="text-white font-semibold">ER</span>
                  </div>
                  <div>
                    <p className="font-semibold">Dr. Emily Rodriguez</p>
                    <p className="text-sm text-text-secondary">Research Analyst</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card-bg border-border-color lg:col-span-3 md:col-span-2">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="text-yellow-400 h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="text-text-secondary mb-4 text-center">
                  "SmartDocQ has become an essential tool in our workflow. The accuracy of responses and the intuitive interface make it perfect for both technical and non-technical team members."
                </p>
                <div className="flex items-center justify-center">
                  <div className="w-12 h-12 bg-accent-blue rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-semibold text-lg">AT</span>
                  </div>
                  <div className="text-center">
                    <p className="font-semibold">Alex Thompson</p>
                    <p className="text-sm text-text-secondary">Product Manager, TechCorp</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact & Info Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary-bg">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Get in Touch</h2>
            <p className="text-xl text-text-secondary">Ready to transform your document workflow?</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-blue/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Mail className="text-primary-blue h-8 w-8" />
              </div>
              <h3 className="font-semibold mb-2">Email Us</h3>
              <p className="text-text-secondary text-sm mb-3">Get support or ask questions</p>
              <a href="mailto:support@smartdocq.com" className="text-primary-blue hover:underline">
                support@smartdocq.com
              </a>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-blue/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Phone className="text-primary-blue h-8 w-8" />
              </div>
              <h3 className="font-semibold mb-2">Call Us</h3>
              <p className="text-text-secondary text-sm mb-3">Mon-Fri, 9AM-6PM EST</p>
              <a href="tel:+1-555-SMARTDQ" className="text-primary-blue hover:underline">
                +1 (555) SMART-DQ
              </a>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-blue/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <MapPin className="text-primary-blue h-8 w-8" />
              </div>
              <h3 className="font-semibold mb-2">Visit Us</h3>
              <p className="text-text-secondary text-sm mb-3">Our headquarters</p>
              <address className="text-primary-blue not-italic text-sm">
                123 Innovation Drive<br />
                San Francisco, CA 94105
              </address>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-blue/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <MessageSquare className="text-primary-blue h-8 w-8" />
              </div>
              <h3 className="font-semibold mb-2">Social Media</h3>
              <p className="text-text-secondary text-sm mb-3">Follow us for updates</p>
              <div className="flex justify-center space-x-3">
                <a href="#" className="text-primary-blue hover:text-blue-400">Twitter</a>
                <a href="#" className="text-primary-blue hover:text-blue-400">LinkedIn</a>
                <a href="#" className="text-primary-blue hover:text-blue-400">GitHub</a>
              </div>
            </div>
          </div>

          <div className="mt-16 pt-8 border-t border-border-color text-center">
            <p className="text-text-secondary text-sm">
              © 2025 SmartDocQ. All rights reserved. | Privacy Policy | Terms of Service | Cookie Policy
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
