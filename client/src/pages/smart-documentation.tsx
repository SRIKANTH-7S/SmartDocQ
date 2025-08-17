import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FileText, MessageSquare, User, Bot, Send } from "lucide-react";

interface Message {
  id: string;
  type: "user" | "bot";
  content: string;
  timestamp: Date;
}

export default function SmartDocumentation() {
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
        content: "I'm analyzing your document to provide the best answer. This is a demo response.",
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, botResponse]);
    }, 1000);
  };

  return (
    <div className="flex h-screen bg-primary-bg">
      {/* Sidebar */}
      <div className="w-64 bg-card-bg border-r border-border-color p-4">
        <div className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center p-3 bg-primary-blue/10 border border-primary-blue/30 rounded-lg" data-testid="document-item-active">
              <FileText className="text-primary-blue mr-3 h-5 w-5" />
              <div>
                <div className="font-medium text-sm">API Documentation</div>
                <div className="text-xs text-text-secondary">How do I authenticate...</div>
              </div>
            </div>
            <div className="flex items-center p-3 hover:bg-border-color/20 rounded-lg cursor-pointer" data-testid="document-item">
              <FileText className="text-text-secondary mr-3 h-5 w-5" />
              <div>
                <div className="font-medium text-sm">User Manual</div>
                <div className="text-xs text-text-secondary">Steps to install the...</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Chat Interface */}
      <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        <div className="border-b border-border-color p-4 flex items-center justify-center">
          <div className="text-center">
            <MessageSquare className="text-primary-blue h-8 w-8 mx-auto mb-2" />
            <h2 className="text-xl font-semibold">Start a conversation</h2>
            <p className="text-text-secondary">Upload a document and ask questions about it</p>
          </div>
        </div>

        {/* Chat Messages Area */}
        <div className="flex-1 p-6 overflow-y-auto">
          <div className="max-w-3xl mx-auto space-y-6">
            {messages.map((message) => (
              <div key={message.id} className="flex items-start space-x-3" data-testid={`message-${message.type}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  message.type === "user" 
                    ? "bg-text-secondary" 
                    : "bg-primary-blue"
                }`}>
                  {message.type === "user" ? (
                    <User className="text-primary-bg h-4 w-4" />
                  ) : (
                    <Bot className="text-white h-4 w-4" />
                  )}
                </div>
                <div className={`p-4 rounded-lg max-w-md ${
                  message.type === "user" 
                    ? "bg-border-color/30" 
                    : "bg-card-bg"
                }`}>
                  <p className="whitespace-pre-wrap">{message.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Input */}
        <div className="border-t border-border-color p-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center space-x-3">
              <div className="flex-1 relative">
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                  placeholder="Ask a question about your document..."
                  className="w-full bg-card-bg border-border-color pr-12 focus:border-primary-blue"
                  data-testid="input-chat-message"
                />
                <Button
                  onClick={handleSendMessage}
                  variant="ghost"
                  size="sm"
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-primary-blue hover:text-blue-400 p-0 h-auto"
                  data-testid="button-send-message"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
