import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MessageSquare, User, Bot, Send, Upload, Plus, X, MoreVertical, FileText, Briefcase } from "lucide-react";
import FileUpload from "@/components/file-upload";
import Navigation from "@/components/navigation";

interface Message {
  id: string;
  type: "user" | "bot";
  content: string;
  timestamp: Date;
}

interface Resume {
  id: string;
  name: string;
  preview: string;
  uploadDate: Date;
  isActive: boolean;
}

interface InterviewSession {
  id: string;
  title: string;
  lastMessage: string;
  timestamp: Date;
  resumeId: string;
}

export default function InterviewCopilot() {
  const [resumes, setResumes] = useState<Resume[]>([
    {
      id: "1",
      name: "John_Doe_Resume.pdf",
      preview: "Senior Software Engineer...",
      uploadDate: new Date(Date.now() - 3600000),
      isActive: true
    },
    {
      id: "2", 
      name: "Jane_Smith_CV.docx",
      preview: "Product Manager with 5 years...",
      uploadDate: new Date(Date.now() - 7200000),
      isActive: false
    }
  ]);

  const [interviewSessions, setInterviewSessions] = useState<InterviewSession[]>([
    {
      id: "1",
      title: "Senior Developer Interview Prep",
      lastMessage: "Generate questions for React experience",
      timestamp: new Date(Date.now() - 60000),
      resumeId: "1"
    },
    {
      id: "2",
      title: "Product Manager Interview",
      lastMessage: "Focus on leadership questions",
      timestamp: new Date(Date.now() - 3600000),
      resumeId: "2"
    }
  ]);

  const [currentSessionId, setCurrentSessionId] = useState("1");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "user",
      content: "Generate interview questions for a senior software engineer position",
      timestamp: new Date(Date.now() - 60000),
    },
    {
      id: "2",
      type: "bot",
      content: "Based on your resume, I've generated tailored interview questions:\n\n**Technical Questions:**\n1. Can you walk me through your experience with React and TypeScript?\n2. How do you approach code reviews and maintaining code quality?\n3. Describe your experience with cloud platforms like AWS.\n\n**Leadership Questions:**\n4. How do you mentor junior developers?\n5. Tell me about a time you had to make a critical technical decision.\n\n**Project-Specific Questions:**\n6. I see you led the migration to microservices. What challenges did you face?\n\nWould you like me to provide suggested answers for any of these questions?",
      timestamp: new Date(Date.now() - 30000),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [showUpload, setShowUpload] = useState(false);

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
      const responses = [
        "Based on your resume, here are some tailored interview questions:\n\n**Technical:**\n• Explain your approach to system design\n• How do you handle performance optimization?\n• Describe your testing strategy\n\n**Behavioral:**\n• Tell me about a challenging project\n• How do you handle tight deadlines?\n• Describe your collaboration style\n\nWould you like suggested answers for any of these?",
        "I've analyzed your experience and generated role-specific questions:\n\n**Leadership & Management:**\n• How do you motivate your team during challenging projects?\n• Describe your approach to performance reviews\n• How do you handle conflicts within your team?\n\n**Strategic Thinking:**\n• How do you prioritize features in a product roadmap?\n• Describe a time you had to pivot strategy\n• How do you measure success?\n\nWould you like me to create a mock interview scenario?",
        "Here are some questions tailored to your background:\n\n**Problem-Solving:**\n• Walk me through how you debug complex issues\n• Describe your approach to learning new technologies\n• How do you handle technical debt?\n\n**Communication:**\n• How do you explain technical concepts to non-technical stakeholders?\n• Describe a time you had to present to senior leadership\n• How do you document your code and decisions?\n\nShall I provide sample answers for practice?",
        "I've created interview questions based on your specific experience:\n\n**Industry-Specific:**\n• How do you stay current with industry trends?\n• Describe your experience with agile methodologies\n• What's your approach to code security?\n\n**Growth & Development:**\n• Where do you see yourself in 5 years?\n• What motivates you in your work?\n• How do you handle constructive feedback?\n\nWould you like me to simulate an interview conversation?"
      ];
      
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: "bot",
        content: randomResponse,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, botResponse]);
    }, 1500);
  };

  const handleFileUpload = (file: File) => {
    const newResume: Resume = {
      id: Date.now().toString(),
      name: file.name,
      preview: "Recently uploaded resume...",
      uploadDate: new Date(),
      isActive: false
    };
    
    setResumes(prev => [...prev, newResume]);
    setShowUpload(false);
  };

  const handleNewSession = () => {
    const newSession: InterviewSession = {
      id: Date.now().toString(),
      title: "New Interview Session",
      lastMessage: "",
      timestamp: new Date(),
      resumeId: resumes[0]?.id || "1"
    };
    
    setInterviewSessions(prev => [newSession, ...prev]);
    setCurrentSessionId(newSession.id);
    setMessages([]);
  };

  const switchSession = (sessionId: string) => {
    setCurrentSessionId(sessionId);
    // In a real app, you'd load messages for this session
    setMessages([]);
  };

  const switchResume = (resumeId: string) => {
    setResumes(prev => prev.map(resume => ({
      ...resume,
      isActive: resume.id === resumeId
    })));
  };

  const currentSession = interviewSessions.find(session => session.id === currentSessionId);

  return (
    <>
      <Navigation 
        onAuthModal={() => {}} 
        isAuthenticated={true} 
        userEmail="user@example.com" 
      />
      <div className="flex h-screen bg-primary-bg pt-16">
      {/* Sidebar */}
      <div className="w-80 bg-card-bg border-r border-border-color flex flex-col">
        {/* Sidebar Header */}
        <div className="p-4 border-b border-border-color">
          <Button 
            onClick={handleNewSession}
            className="w-full bg-primary-blue hover:bg-blue-600 mb-3"
            data-testid="button-new-session"
          >
            <Plus className="h-4 w-4 mr-2" />
            New Interview Session
          </Button>
          <Button
            onClick={() => setShowUpload(!showUpload)}
            variant="outline" 
            className="w-full border-border-color"
            data-testid="button-upload-resume"
          >
            <Upload className="h-4 w-4 mr-2" />
            Upload Resume
          </Button>
        </div>

        {/* File Upload Area */}
        {showUpload && (
          <div className="p-4 border-b border-border-color">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-medium">Upload Resume</h3>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => setShowUpload(false)}
                  data-testid="button-close-upload"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <FileUpload
                onFileSelect={handleFileUpload}
                acceptedTypes=".pdf,.docx,.txt"
                maxSize={10}
                className="min-h-[100px]"
              />
            </div>
          </div>
        )}

        {/* Resumes Section */}
        <div className="p-4 border-b border-border-color">
          <h3 className="text-sm font-medium text-text-secondary mb-3">Resumes</h3>
          <div className="space-y-2">
            {resumes.map((resume) => (
              <div 
                key={resume.id}
                className={`flex items-center p-2 rounded-lg cursor-pointer transition-colors ${
                  resume.isActive 
                    ? "bg-primary-blue/10 border border-primary-blue/30" 
                    : "hover:bg-border-color/20"
                }`}
                onClick={() => switchResume(resume.id)}
                data-testid={`resume-${resume.id}`}
              >
                <Briefcase className={`mr-3 h-4 w-4 ${resume.isActive ? "text-primary-blue" : "text-text-secondary"}`} />
                <div className="flex-1 min-w-0">
                  <div className={`font-medium text-xs truncate ${resume.isActive ? "text-primary-blue" : ""}`}>
                    {resume.name}
                  </div>
                  <div className="text-xs text-text-secondary truncate">
                    {resume.preview}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interview Sessions History */}
        <div className="flex-1 overflow-y-auto p-4">
          <h3 className="text-sm font-medium text-text-secondary mb-3">Interview Sessions</h3>
          <div className="space-y-2">
            {interviewSessions.map((session) => (
              <div
                key={session.id}
                className={`p-3 rounded-lg cursor-pointer transition-colors ${
                  session.id === currentSessionId
                    ? "bg-primary-blue/10 border border-primary-blue/30"
                    : "hover:bg-border-color/20"
                }`}
                onClick={() => switchSession(session.id)}
                data-testid={`session-${session.id}`}
              >
                <div className={`font-medium text-sm truncate mb-1 ${
                  session.id === currentSessionId ? "text-primary-blue" : ""
                }`}>
                  {session.title}
                </div>
                <div className="text-xs text-text-secondary truncate">
                  {session.lastMessage || "No messages yet"}
                </div>
                <div className="text-xs text-text-secondary mt-1">
                  {session.timestamp.toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Chat Interface */}
      <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        <div className="border-b border-border-color p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <MessageSquare className="text-primary-blue h-6 w-6 mr-3" />
              <div>
                <h2 className="font-semibold">{currentSession?.title || "Interview Copilot"}</h2>
                <p className="text-sm text-text-secondary">
                  {resumes.find(r => r.isActive)?.name || "No resume selected"}
                </p>
              </div>
            </div>
            <Button variant="ghost" size="sm" data-testid="button-session-options">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Chat Messages Area */}
        <div className="flex-1 p-6 overflow-y-auto">
          {messages.length === 0 ? (
            <div className="flex items-center justify-center h-full">
              <div className="text-center max-w-md">
                <Bot className="text-primary-blue h-12 w-12 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Start interview preparation</h3>
                <p className="text-text-secondary mb-6">
                  I'm ready to help you prepare for your interview. Upload a resume and I'll generate relevant questions, provide practice scenarios, and help you craft perfect answers!
                </p>
                <div className="space-y-2 text-sm text-text-secondary">
                  <p>💡 Try saying: "Generate interview questions for this role"</p>
                  <p>💡 Or: "Help me practice behavioral questions"</p>
                  <p>💡 Or: "Create a mock interview scenario"</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="max-w-4xl mx-auto space-y-6">
              {messages.map((message) => (
                <div key={message.id} className="flex items-start space-x-4" data-testid={`message-${message.type}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    message.type === "user" 
                      ? "bg-primary-blue" 
                      : "bg-card-bg border border-border-color"
                  }`}>
                    {message.type === "user" ? (
                      <User className="text-white h-4 w-4" />
                    ) : (
                      <Bot className="text-primary-blue h-4 w-4" />
                    )}
                  </div>
                  <div className={`flex-1 ${
                    message.type === "user" 
                      ? "bg-primary-blue/10 p-4 rounded-lg" 
                      : "bg-transparent"
                  }`}>
                    <div className={`${message.type === "user" ? "text-white" : ""}`}>
                      <p className="whitespace-pre-wrap leading-relaxed">{message.content}</p>
                    </div>
                    <div className="text-xs text-text-secondary mt-2">
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Chat Input */}
        <div className="border-t border-border-color p-4">
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && !e.shiftKey && handleSendMessage()}
                placeholder="Ask for interview questions, practice scenarios, or career advice..."
                className="w-full bg-card-bg border-border-color pr-12 focus:border-primary-blue"
                data-testid="input-chat-message"
              />
              <Button
                onClick={handleSendMessage}
                disabled={!inputValue.trim()}
                variant="ghost"
                size="sm"
                className="absolute right-2 top-1/2 transform -translate-y-1/2 text-primary-blue hover:text-blue-400 disabled:opacity-50"
                data-testid="button-send-message"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
            <div className="text-xs text-text-secondary mt-2 text-center">
              Interview Copilot provides practice questions and feedback. Results may vary for different roles.
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}
