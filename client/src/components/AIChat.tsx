import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Bot, Send, User, Lightbulb } from "lucide-react";
import { useState } from "react";

interface Message {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
  suggestions?: string[];
}

interface AIChatProps {
  onSoftwareSuggestions: (suggestions: string[]) => void;
}

export default function AIChat({ onSoftwareSuggestions }: AIChatProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'ai',
      content: "Hi! I'm your AI assistant. Tell me about your goals and I'll recommend the perfect software bundle for your system. For example, you could say 'I want to set up a game development environment' or 'I need tools for content creation'.",
      timestamp: new Date(),
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      let aiResponse = "";
      let suggestions: string[] = [];
      
      const input = inputValue.toLowerCase();
      
      if (input.includes('game') || input.includes('development') || input.includes('unity')) {
        aiResponse = "Perfect! For game development, I recommend this software bundle: Visual Studio Code for coding, Unity Hub for game engine, Blender for 3D modeling, and Git for version control. This setup will give you everything needed for indie game development.";
        suggestions = ['Visual Studio Code', 'Unity Hub', 'Blender', 'Git'];
      } else if (input.includes('content') || input.includes('video') || input.includes('streaming')) {
        aiResponse = "Great choice! For content creation, I suggest: OBS Studio for streaming/recording, Adobe Premiere Pro for video editing, Audacity for audio editing, and GIMP for image editing. This bundle covers all major content creation needs.";
        suggestions = ['OBS Studio', 'Adobe Premiere Pro', 'Audacity', 'GIMP'];
      } else if (input.includes('web') || input.includes('frontend') || input.includes('backend')) {
        aiResponse = "Excellent! For web development, I recommend: Visual Studio Code as your editor, Node.js for backend development, Chrome for testing, and Git for version control. This stack is perfect for modern web development.";
        suggestions = ['Visual Studio Code', 'Node.js', 'Google Chrome', 'Git'];
      } else {
        aiResponse = "I'd be happy to help! Could you be more specific about what you want to achieve? For example, are you interested in: game development, web development, content creation, data analysis, or something else?";
      }

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: aiResponse,
        timestamp: new Date(),
        suggestions
      };

      setMessages(prev => [...prev, aiMessage]);
      if (suggestions.length > 0) {
        onSoftwareSuggestions(suggestions);
      }
      setIsTyping(false);
    }, 2000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <Card className="h-96">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Bot className="h-5 w-5 text-accent" />
          AI Assistant
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col h-80">
        <ScrollArea className="flex-1 pr-4" data-testid="scroll-messages">
          <div className="space-y-4">
            {messages.map(message => (
              <div key={message.id} className={`flex gap-3 ${message.type === 'user' ? 'justify-end' : ''}`}>
                <div className={`flex gap-3 max-w-[80%] ${message.type === 'user' ? 'flex-row-reverse' : ''}`}>
                  <Avatar className="h-8 w-8">
                    <AvatarFallback>
                      {message.type === 'ai' ? <Bot className="h-4 w-4" /> : <User className="h-4 w-4" />}
                    </AvatarFallback>
                  </Avatar>
                  <div className="space-y-2">
                    <div className={`rounded-lg p-3 ${
                      message.type === 'ai' 
                        ? 'bg-muted text-muted-foreground' 
                        : 'bg-primary text-primary-foreground'
                    }`}>
                      <p className="text-sm" data-testid={`message-${message.id}`}>{message.content}</p>
                    </div>
                    {message.suggestions && message.suggestions.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {message.suggestions.map((suggestion, idx) => (
                          <Badge 
                            key={idx} 
                            variant="outline" 
                            className="text-xs cursor-pointer hover-elevate"
                            onClick={() => onSoftwareSuggestions([suggestion])}
                            data-testid={`suggestion-${suggestion}`}
                          >
                            <Lightbulb className="h-3 w-3 mr-1" />
                            {suggestion}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex gap-3">
                <Avatar className="h-8 w-8">
                  <AvatarFallback>
                    <Bot className="h-4 w-4" />
                  </AvatarFallback>
                </Avatar>
                <div className="bg-muted rounded-lg p-3">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
        
        <div className="flex gap-2 pt-4">
          <Input
            placeholder="Describe what you want to accomplish..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            disabled={isTyping}
            data-testid="input-chat-message"
          />
          <Button 
            onClick={handleSend}
            disabled={isTyping || !inputValue.trim()}
            data-testid="button-send-message"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}