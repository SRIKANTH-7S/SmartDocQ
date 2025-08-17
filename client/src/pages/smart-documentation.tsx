import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FileText, MessageSquare, User, Bot, Send, Upload, Plus, X, MoreVertical } from "lucide-react";
import FileUpload from "@/components/file-upload";
import Navigation from "@/components/navigation";

interface Message {
  id: string;
  type: "user" | "bot";
  content: string;
  timestamp: Date;
}

interface Document {
  id: string;
  name: string;
  preview: string;
  uploadDate: Date;
  isActive: boolean;
}

interface ChatSession {
  id: string;
  title: string;
  lastMessage: string;
  timestamp: Date;
  documentId: string;
}

export default function SmartDocumentation() {
  const [documents, setDocuments] = useState<Document[]>([
    {
      id: "1",
      name: "API Documentation",
      preview: "How do I authenticate...",
      uploadDate: new Date(Date.now() - 3600000),
      isActive: true
    },
    {
      id: "2", 
      name: "User Manual",
      preview: "Steps to install the...",
      uploadDate: new Date(Date.now() - 7200000),
      isActive: false
    }
  ]);

  const [chatSessions, setChatSessions] = useState<ChatSession[]>([
    {
      id: "1",
      title: "API Authentication Questions",
      lastMessage: "How do I authenticate with the API?",
      timestamp: new Date(Date.now() - 60000),
      documentId: "1"
    },
    {
      id: "2",
      title: "Installation Process",
      lastMessage: "What are the system requirements?",
      timestamp: new Date(Date.now() - 3600000),
      documentId: "2"
    }
  ]);

  const [currentChatId, setCurrentChatId] = useState("1");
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
      content: "Based on your API documentation, authentication requires an API key in the Authorization header. Here's the format:\n\n```\nAuthorization: Bearer YOUR_API_KEY\n```\n\nYou can obtain your API key from the developer dashboard under the 'API Keys' section.",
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
        "Based on your document, I found relevant information in section 3.2. The authentication process requires two steps:\n\n1. Obtain an API key from your dashboard\n2. Include it in the Authorization header as shown above",
        "Looking at the uploaded document, I can see that this relates to your installation requirements. The minimum system requirements are:\n\n• Node.js 16 or higher\n• 4GB RAM minimum\n• 10GB available disk space",
        "From the document analysis, this appears to be covered in the troubleshooting section. Here are the recommended solutions:\n\n1. Clear your browser cache\n2. Restart the application\n3. Check your network connection",
        "According to the documentation you uploaded, this feature was introduced in version 2.1. Here's how to implement it:\n\n```javascript\nconst config = {\n  feature: 'advanced-mode',\n  enabled: true\n};\n```"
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
    const newDoc: Document = {
      id: Date.now().toString(),
      name: file.name,
      preview: "Recently uploaded document...",
      uploadDate: new Date(),
      isActive: false
    };
    
    setDocuments(prev => [...prev, newDoc]);
    setShowUpload(false);
  };

  const handleNewChat = () => {
    const newChat: ChatSession = {
      id: Date.now().toString(),
      title: "New Chat",
      lastMessage: "",
      timestamp: new Date(),
      documentId: documents[0]?.id || "1"
    };
    
    setChatSessions(prev => [newChat, ...prev]);
    setCurrentChatId(newChat.id);
    setMessages([]);
  };

  const switchChat = (chatId: string) => {
    setCurrentChatId(chatId);
    // In a real app, you'd load messages for this chat
    setMessages([]);
  };

  const switchDocument = (docId: string) => {
    setDocuments(prev => prev.map(doc => ({
      ...doc,
      isActive: doc.id === docId
    })));
  };

  const currentChat = chatSessions.find(chat => chat.id === currentChatId);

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
            onClick={handleNewChat}
            className="w-full bg-primary-blue hover:bg-blue-600 mb-3"
            data-testid="button-new-chat"
          >
            <Plus className="h-4 w-4 mr-2" />
            New Chat
          </Button>
          <Button
            onClick={() => setShowUpload(!showUpload)}
            variant="outline" 
            className="w-full border-border-color"
            data-testid="button-upload-doc"
          >
            <Upload className="h-4 w-4 mr-2" />
            Upload Document
          </Button>
        </div>

        {/* File Upload Area */}
        {showUpload && (
          <div className="p-4 border-b border-border-color">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-medium">Upload Document</h3>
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

        {/* Documents Section */}
        <div className="p-4 border-b border-border-color">
          <h3 className="text-sm font-medium text-text-secondary mb-3">Documents</h3>
          <div className="space-y-2">
            {documents.map((doc) => (
              <div 
                key={doc.id}
                className={`flex items-center p-2 rounded-lg cursor-pointer transition-colors ${
                  doc.isActive 
                    ? "bg-primary-blue/10 border border-primary-blue/30" 
                    : "hover:bg-border-color/20"
                }`}
                onClick={() => switchDocument(doc.id)}
                data-testid={`document-${doc.id}`}
              >
                <FileText className={`mr-3 h-4 w-4 ${doc.isActive ? "text-primary-blue" : "text-text-secondary"}`} />
                <div className="flex-1 min-w-0">
                  <div className={`font-medium text-xs truncate ${doc.isActive ? "text-primary-blue" : ""}`}>
                    {doc.name}
                  </div>
                  <div className="text-xs text-text-secondary truncate">
                    {doc.preview}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat History */}
        <div className="flex-1 overflow-y-auto p-4">
          <h3 className="text-sm font-medium text-text-secondary mb-3">Recent Chats</h3>
          <div className="space-y-2">
            {chatSessions.map((chat) => (
              <div
                key={chat.id}
                className={`p-3 rounded-lg cursor-pointer transition-colors ${
                  chat.id === currentChatId
                    ? "bg-primary-blue/10 border border-primary-blue/30"
                    : "hover:bg-border-color/20"
                }`}
                onClick={() => switchChat(chat.id)}
                data-testid={`chat-${chat.id}`}
              >
                <div className={`font-medium text-sm truncate mb-1 ${
                  chat.id === currentChatId ? "text-primary-blue" : ""
                }`}>
                  {chat.title}
                </div>
                <div className="text-xs text-text-secondary truncate">
                  {chat.lastMessage || "No messages yet"}
                </div>
                <div className="text-xs text-text-secondary mt-1">
                  {chat.timestamp.toLocaleDateString()}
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
                <h2 className="font-semibold">{currentChat?.title || "Smart Documentation"}</h2>
                <p className="text-sm text-text-secondary">
                  {documents.find(d => d.isActive)?.name || "No document selected"}
                </p>
              </div>
            </div>
            <Button variant="ghost" size="sm" data-testid="button-chat-options">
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
                <h3 className="text-lg font-semibold mb-2">Start a conversation</h3>
                <p className="text-text-secondary mb-6">
                  I'm ready to help you analyze and answer questions about your documents. Upload a document and start asking questions!
                </p>
                <div className="space-y-2 text-sm text-text-secondary">
                  <p>💡 Try asking: "What is this document about?"</p>
                  <p>💡 Or: "Summarize the key points"</p>
                  <p>💡 Or: "Extract the main requirements"</p>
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
                placeholder="Ask a question about your document... (Shift+Enter for new line)"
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
              SmartDocQ uses AI to analyze your documents. Responses may contain errors.
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}
