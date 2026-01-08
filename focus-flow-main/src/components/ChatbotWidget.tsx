// // components/ChatbotWidget.tsx
// import { useState, useRef, useEffect } from 'react';
// import { Button } from "@/components/ui/button";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { ScrollArea } from "@/components/ui/scroll-area";
// import { Textarea } from "@/components/ui/textarea";
// import { 
//   Send, 
//   Bot, 
//   X, 
//   Minimize2, 
//   Maximize2, 
//   MessageCircle,
//   Sparkles,
//   Clock,
//   Target,
//   Zap,
//   Brain
// } from "lucide-react";
// import { cn } from "@/lib/utils";

// interface Message {
//   id: string;
//   text: string;
//   sender: 'user' | 'bot';
//   timestamp: Date;
//   type?: 'insight' | 'tip' | 'reminder' | 'general';
// }

// export const ChatbotWidget = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [isMinimized, setIsMinimized] = useState(false);
//   const [messages, setMessages] = useState<Message[]>([
//     {
//       id: '1',
//       text: 'Hello! I\'m your Focus Assistant. I can help you with:\n\n• Focus techniques & productivity tips\n• Understanding your dashboard metrics\n• Time management strategies\n• Digital wellbeing advice\n\nWhat would you like to know today?',
//       sender: 'bot',
//       timestamp: new Date(),
//       type: 'tip'
//     }
//   ]);
//   const [inputText, setInputText] = useState('');
//   const [isLoading, setIsLoading] = useState(false);
//   const messagesEndRef = useRef<HTMLDivElement>(null);
//   const inputRef = useRef<HTMLTextAreaElement>(null);

//   const scrollToBottom = () => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   };
  
//   useEffect(() => {
//     scrollToBottom();
//     if (isOpen && inputRef.current) {
//       inputRef.current.focus();
//     }
//   }, [messages, isOpen]);

//   const handleSendMessage = async () => {
//     if (!inputText.trim() || isLoading) return;

//     const userMessage: Message = {
//       id: Date.now().toString(),
//       text: inputText,
//       sender: 'user',
//       timestamp: new Date()
//     };

//     setMessages(prev => [...prev, userMessage]);
//     const userQuestion = inputText;
//     setInputText('');
//     setIsLoading(true);

//     // Simulate API delay
//     setTimeout(() => {
//       const botResponse = generateLocalResponse(userQuestion);
      
//       const botMessage: Message = {
//         id: (Date.now() + 1).toString(),
//         text: botResponse.text,
//         sender: 'bot',
//         timestamp: new Date(),
//         type: botResponse.type
//       };

//       setMessages(prev => [...prev, botMessage]);
//       setIsLoading(false);
//     }, 800);
//   };
  
//   const generateLocalResponse = (userInput: string): { text: string; type: Message['type'] } => {
//     const input = userInput.toLowerCase();
    
//     // Focus & Productivity Responses
//     if (input.includes('focus') || input.includes('concentrate') || input.includes('attention')) {
//       return {
//         text: `**Focus Techniques You Can Try:**\n\n🎯 **Pomodoro Method**: 25min work + 5min break\n🎯 **52/17 Rule**: 52min work + 17min break\n🎯 **Time Blocking**: Schedule specific tasks\n🎯 **Deep Work**: 90min uninterrupted sessions\n\nTry starting a Focus Timer session to practice these!`,
//         type: 'tip'
//       };
//     }
    
//     if (input.includes('distract') || input.includes('social media') || input.includes('phone')) {
//       return {
//         text: `**Managing Distractions:**\n\n🚫 **Use Website Blocking** for distracting sites\n📵 **Set Phone Focus Mode** during work hours\n⏰ **Schedule Social Media Time** (e.g., 15min after lunch)\n🎧 **Use Noise-Cancelling** or focus music\n\nYour dashboard shows which apps distract you most.`,
//         type: 'reminder'
//       };
//     }
    
//     if (input.includes('score') || input.includes('metric') || input.includes('analytics')) {
//       return {
//         text: `**Understanding Your Focus Score:**\n\n📊 **Score Factors**:\n• Productive time (45%)\n• Task completion (30%)\n• Distraction frequency (25%)\n\n📈 **To Improve**:\n• Consistent work sessions\n• Fewer app switches\n• Complete scheduled tasks\n• Regular breaks\n\nYour score updates in real-time!`,
//         type: 'insight'
//       };
//     }
    
//     if (input.includes('break') || input.includes('rest') || input.includes('pause')) {
//       return {
//         text: `**Smart Break Strategies:**\n\n👁️ **20-20-20 Rule**: Every 20min, look 20ft away for 20sec\n🏃 **Micro-breaks**: 5min every hour for stretching\n🍃 **Nature Break**: Look at greenery for mental refresh\n💧 **Hydration Break**: Drink water every hour\n\nYour brain needs breaks to maintain high focus!`,
//         type: 'tip'
//       };
//     }
    
//     if (input.includes('time') || input.includes('schedule') || input.includes('manage')) {
//       return {
//         text: `**Time Management Tips:**\n\n⏳ **Most Productive Hours**: 9-11 AM (for most people)\n📅 **Plan Tomorrow Tonight**: Review tasks before bed\n🎯 **Eat That Frog**: Do hardest task first\n📊 **Track Time**: Use your Screen Time Chart to identify patterns\n\nCheck your Weekly Overview for time trends!`,
//         type: 'tip'
//       };
//     }
    
//     if (input.includes('hello') || input.includes('hi') || input.includes('hey')) {
//       return {
//         text: 'Hello! 👋 I\'m your AI Focus Assistant. I can help you with:\n\n• Focus techniques\n• Productivity strategies\n• Understanding your dashboard\n• Time management\n• Digital wellbeing\n\nWhat would you like to improve today?',
//         type: 'general'
//       };
//     }
    
//     if (input.includes('help') || input.includes('feature') || input.includes('what can you do')) {
//       return {
//         text: `**I Can Help With:**\n\n🤖 **Focus Coaching**: Personalized techniques\n📈 **Dashboard Insights**: Explain your metrics\n⏰ **Time Management**: Scheduling strategies\n🚫 **Distraction Control**: Blocking strategies\n💡 **Productivity Tips**: Daily improvements\n🎯 **Goal Setting**: Achieve more in less time\n\nTry asking about specific challenges!`,
//         type: 'tip'
//       };
//     }
    
//     // Default response
//     return {
//       text: `**Focus Assistant Here!** 🤖\n\nI specialize in productivity and focus optimization. Try asking me about:\n\n🎯 Focus techniques\n📊 Your dashboard metrics\n⏰ Time management\n🚫 Distraction control\n💪 Productivity habits\n\nOr be specific about what you'd like to improve!`,
//       type: 'general'
//     };
//   };

//   const handleKeyPress = (e: React.KeyboardEvent) => {
//     if (e.key === 'Enter' && !e.shiftKey) {
//       e.preventDefault();
//       handleSendMessage();
//     }
//   };

//   const clearChat = () => {
//     setMessages([{
//       id: '1',
//       text: 'Chat cleared! I\'m ready to help. What would you like to know about focus and productivity today?',
//       sender: 'bot',
//       timestamp: new Date(),
//       type: 'general'
//     }]);
//   };

//   const quickActions = [
//     { icon: <Clock className="w-4 h-4" />, text: "Best focus method?", action: "What's the most effective focus technique for deep work?" },
//     { icon: <Target className="w-4 h-4" />, text: "Improve score", action: "How can I improve my focus score quickly?" },
//     { icon: <Zap className="w-4 h-4" />, text: "Beat procrastination", action: "How do I overcome procrastination?" },
//     { icon: <Brain className="w-4 h-4" />, text: "Mental fatigue", action: "How to deal with mental fatigue while working?" },
//   ];

//   const handleQuickAction = (action: string) => {
//     setInputText(action);
//     setTimeout(() => {
//       handleSendMessage();
//     }, 100);
//   };

//   return (
//     <>
//       {/* Floating Button */}
//       {!isOpen && (
//         <Button
//           onClick={() => setIsOpen(true)}
//           className="fixed bottom-6 right-6 rounded-full w-14 h-14 shadow-lg z-50 bg-gradient-to-br from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90"
//           size="icon"
//         >
//           <MessageCircle className="w-6 h-6" />
//           <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
//         </Button>
//       )}

//       {/* Chat Widget */}
//       {isOpen && (
//         <Card className={cn(
//           "fixed bottom-6 right-6 w-96 h-[600px] z-50 shadow-2xl border-2 border-primary/20 flex flex-col",
//           isMinimized && "h-auto"
//         )}>
//           <CardHeader className="p-4 pb-2 border-b bg-gradient-to-r from-primary/5 to-transparent">
//             <div className="flex items-center justify-between">
//               <div className="flex items-center gap-3">
//                 <div className="p-2 rounded-full bg-gradient-to-br from-primary to-purple-500">
//                   <Brain className="w-5 h-5 text-white" />
//                 </div>
//                 <div>
//                   <CardTitle className="text-lg flex items-center gap-2">
//                     Focus Assistant
//                     <Sparkles className="w-4 h-4 text-yellow-500" />
//                   </CardTitle>
//                   <p className="text-xs text-muted-foreground">AI Productivity Coach • Always Online</p>
//                 </div>
//               </div>
//               <div className="flex items-center gap-1">
//                 <Button
//                   variant="ghost"
//                   size="icon"
//                   onClick={() => setIsMinimized(!isMinimized)}
//                   className="h-8 w-8 hover:bg-primary/10"
//                 >
//                   {isMinimized ? (
//                     <Maximize2 className="w-4 h-4" />
//                   ) : (
//                     <Minimize2 className="w-4 h-4" />
//                   )}
//                 </Button>
//                 <Button
//                   variant="ghost"
//                   size="icon"
//                   onClick={() => setIsOpen(false)}
//                   className="h-8 w-8 hover:bg-primary/10"
//                 >
//                   <X className="w-4 h-4" />
//                 </Button>
//               </div>
//             </div>
//           </CardHeader>

//           {!isMinimized && (
//             <>
//               <CardContent className="p-0 flex-1 flex flex-col">
//                 {/* Quick Actions */}
//                 <div className="p-4 border-b">
//                   <p className="text-sm text-muted-foreground mb-2">Quick questions:</p>
//                   <div className="flex flex-wrap gap-2">
//                     {quickActions.map((action, index) => (
//                       <Button
//                         key={index}
//                         variant="outline"
//                         size="sm"
//                         onClick={() => handleQuickAction(action.action)}
//                         className="text-xs h-8 gap-1.5"
//                       >
//                         {action.icon}
//                         {action.text}
//                       </Button>
//                     ))}
//                   </div>
//                 </div>

//                 {/* Messages Area */}
//                 <ScrollArea className="flex-1 p-4">
//                   <div className="space-y-4">
//                     {messages.map((message) => (
//                       <div
//                         key={message.id}
//                         className={cn(
//                           "flex gap-3",
//                           message.sender === 'user' ? 'justify-end' : 'justify-start'
//                         )}
//                       >
//                         {message.sender === 'bot' && (
//                           <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-primary to-purple-500 flex items-center justify-center">
//                             <Bot className="w-4 h-4 text-white" />
//                           </div>
//                         )}
//                         <div
//                           className={cn(
//                             "max-w-[85%] rounded-2xl px-4 py-3 relative",
//                             message.sender === 'user'
//                               ? 'bg-gradient-to-r from-primary to-primary/80 text-primary-foreground rounded-br-none shadow-sm'
//                               : cn(
//                                 'bg-gradient-to-r from-muted to-background border rounded-bl-none',
//                                 message.type === 'tip' && 'border-l-4 border-l-green-500',
//                                 message.type === 'insight' && 'border-l-4 border-l-blue-500',
//                                 message.type === 'reminder' && 'border-l-4 border-l-orange-500'
//                               )
//                           )}
//                         >
//                           <p className="text-sm whitespace-pre-wrap leading-relaxed">
//                             {message.text.split('**').map((part, index) => 
//                               index % 2 === 1 ? (
//                                 <span key={index} className="font-semibold">{part}</span>
//                               ) : (
//                                 part
//                               )
//                             )}
//                           </p>
//                           <p className={cn(
//                             "text-xs mt-2",
//                             message.sender === 'user' ? 'text-primary-foreground/70' : 'text-muted-foreground'
//                           )}>
//                             {message.timestamp.toLocaleTimeString([], { 
//                               hour: '2-digit', 
//                               minute: '2-digit' 
//                             })}
//                             {message.type && message.sender === 'bot' && (
//                               <span className="ml-2 px-2 py-0.5 rounded-full text-xs bg-primary/10">
//                                 {message.type}
//                               </span>
//                             )}
//                           </p>
//                         </div>
//                         {message.sender === 'user' && (
//                           <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-r from-primary/20 to-primary/10 border border-primary/20 flex items-center justify-center">
//                             <span className="text-xs font-medium text-primary">U</span>
//                           </div>
//                         )}
//                       </div>
//                     ))}
//                     {isLoading && (
//                       <div className="flex gap-3 justify-start">
//                         <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-primary to-purple-500 flex items-center justify-center">
//                           <Bot className="w-4 h-4 text-white" />
//                         </div>
//                         <div className="bg-gradient-to-r from-muted to-background rounded-2xl rounded-bl-none px-4 py-3">
//                           <div className="flex gap-2">
//                             <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
//                             <div className="w-2 h-2 rounded-full bg-primary animate-pulse" style={{ animationDelay: '0.2s' }}></div>
//                             <div className="w-2 h-2 rounded-full bg-primary animate-pulse" style={{ animationDelay: '0.4s' }}></div>
//                           </div>
//                         </div>
//                       </div>
//                     )}
//                     <div ref={messagesEndRef} />
//                   </div>
//                 </ScrollArea>

//                 {/* Input Area */}
//                 <div className="p-4 border-t">
//                   <div className="flex gap-2">
//                     <Textarea
//                       ref={inputRef}
//                       value={inputText}
//                       onChange={(e) => setInputText(e.target.value)}
//                       onKeyDown={handleKeyPress}
//                       placeholder="Ask about productivity, focus techniques..."
//                       className="flex-1 min-h-[60px] resize-none"
//                       disabled={isLoading}
//                     />
//                     <Button
//                       onClick={handleSendMessage}
//                       disabled={!inputText.trim() || isLoading}
//                       size="icon"
//                       className="h-[60px] w-[60px] bg-gradient-to-br from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90"
//                     >
//                       <Send className="w-5 h-5" />
//                     </Button>
//                   </div>
//                   <div className="flex justify-between mt-3">
//                     <Button
//                       variant="ghost"
//                       size="sm"
//                       onClick={clearChat}
//                       className="text-xs h-7 gap-1"
//                     >
//                       <X className="w-3 h-3" />
//                       Clear Chat
//                     </Button>
//                     <div className="flex items-center gap-2 text-xs text-muted-foreground">
//                       <div className="flex items-center gap-1">
//                         <div className="w-2 h-2 rounded-full bg-green-500"></div>
//                         <span>Online</span>
//                       </div>
//                       <span>•</span>
//                       <span>AI Focus Coach</span>
//                     </div>
//                   </div>
//                 </div>
//               </CardContent>
//             </>
//           )}
//         </Card>
//       )}
//     </>
//   );
  
// };

// components/ChatbotWidget.tsx - FIXED VERSION
import { useState, useRef, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Textarea } from "@/components/ui/textarea";
import { 
  Send, 
  Bot, 
  X, 
  Minimize2, 
  Maximize2, 
  MessageCircle,
  Sparkles,
  Clock,
  Target,
  Zap,
  Brain,
  Loader2
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  type?: 'tip' | 'insight' | 'reminder' | 'warning' | 'general';
}

interface ChatbotWidgetProps {
  focusScore?: number | null;
}

const BACKEND_URL = "http://localhost:8000";

export const ChatbotWidget: React.FC<ChatbotWidgetProps> = ({ focusScore = null }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! 👋 I\'m your AI Focus Assistant powered by Gemini.\n\nI can help you with:\n\n• **Focus techniques** & productivity tips\n• **Understanding** your dashboard metrics\n• **Time management** strategies\n• **Digital wellbeing** advice\n\nWhat would you like to know today?',
      sender: 'bot',
      timestamp: new Date(),
      type: 'general'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [connectionError, setConnectionError] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
    if (isOpen && inputRef.current && !isMinimized) {
      inputRef.current.focus();
    }
  }, [messages, isOpen, isMinimized]);

  // Backend API call function
  const fetchBotResponse = async (userInput: string): Promise<{ text: string; type: string }> => {
    try {
      const response = await fetch(`${BACKEND_URL}/api/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: userInput,
          user_id: "user_123",
          context: {
            focus_score: focusScore,
            time_of_day: new Date().getHours(),
            day_of_week: new Date().toLocaleDateString('en-US', { weekday: 'long' }),
          }
        }),
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      setConnectionError(false);
      
      return {
        text: data.response || data.message || "I'm here to help!",
        type: data.type || 'general'
      };
      
    } catch (error) {
      console.error('Backend connection error:', error);
      setConnectionError(true);
      throw error;
    }
  };

  // Main send message function
  const handleSendMessage = async () => {
    if (!inputText.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    const userQuestion = inputText;
    setInputText('');
    setIsLoading(true);

    try {
      const botResponse = await fetchBotResponse(userQuestion);
      
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponse.text,
        sender: 'bot',
        timestamp: new Date(),
        type: botResponse.type as Message['type']
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('Error getting bot response:', error);
      
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: '❌ **Connection Error**\n\nI\'m having trouble connecting to my brain right now. Please make sure:\n\n• The backend server is running on port 8000\n• Your internet connection is stable\n\nTry asking again in a moment!',
        sender: 'bot',
        timestamp: new Date(),
        type: 'warning'
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const clearChat = () => {
    setMessages([{
      id: '1',
      text: '🧹 **Chat cleared!**\n\nI\'m ready to help. What would you like to know about focus and productivity?',
      sender: 'bot',
      timestamp: new Date(),
      type: 'general'
    }]);
  };

  const quickActions = [
    { icon: <Clock className="w-3 h-3" />, text: "Focus tips", action: "What are the best focus techniques?" },
    { icon: <Target className="w-3 h-3" />, text: "Improve score", action: "How can I improve my focus score?" },
    { icon: <Zap className="w-3 h-3" />, text: "Beat procrastination", action: "How do I overcome procrastination?" },
    { icon: <Brain className="w-3 h-3" />, text: "Energy boost", action: "How to boost mental energy?" },
  ];

  const handleQuickAction = (action: string) => {
    setInputText(action);
    // Auto-send after setting text
    setTimeout(() => {
      const syntheticInput = action;
      setInputText('');
      
      const userMessage: Message = {
        id: Date.now().toString(),
        text: syntheticInput,
        sender: 'user',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, userMessage]);
      setIsLoading(true);
      
      fetchBotResponse(syntheticInput)
        .then(botResponse => {
          const botMessage: Message = {
            id: (Date.now() + 1).toString(),
            text: botResponse.text,
            sender: 'bot',
            timestamp: new Date(),
            type: botResponse.type as Message['type']
          };
          setMessages(prev => [...prev, botMessage]);
        })
        .catch(() => {
          const errorMessage: Message = {
            id: (Date.now() + 1).toString(),
            text: '❌ Connection error. Please try again.',
            sender: 'bot',
            timestamp: new Date(),
            type: 'warning'
          };
          setMessages(prev => [...prev, errorMessage]);
        })
        .finally(() => setIsLoading(false));
    }, 100);
  };

  // Fetch daily tip from backend
  const fetchDailyTip = async () => {
    try {
      const response = await fetch(`${BACKEND_URL}/api/chat/daily-tip`);
      if (response.ok) {
        const data = await response.json();
        setMessages(prev => [...prev, {
          id: Date.now().toString(),
          text: `**Daily Productivity Tip** 💡\n\n${data.tip}`,
          sender: 'bot',
          timestamp: new Date(),
          type: 'tip'
        }]);
      }
    } catch (error) {
      console.error('Error fetching daily tip:', error);
    }
  };

  // Check backend connection on mount
  useEffect(() => {
    const checkBackend = async () => {
      try {
        const response = await fetch(`${BACKEND_URL}/api/health`);
        if (response.ok) {
          setConnectionError(false);
        }
      } catch {
        setConnectionError(true);
      }
    };
    
    checkBackend();
  }, []);

  return (
    <>
      {/* Floating Button - FIXED POSITION */}
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-4 right-4 rounded-full w-14 h-14 shadow-2xl z-[9999] bg-gradient-to-br from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 hover:scale-110 transition-transform"
          size="icon"
        >
          <MessageCircle className="w-6 h-6" />
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
        </Button>
      )}

      {/* Chat Widget - FIXED AT BOTTOM RIGHT */}
      {isOpen && (
        <Card className={cn(
          "fixed right-4 z-[9999] shadow-2xl border-2 border-primary/20 flex flex-col transition-all",
          isMinimized 
            ? "bottom-4 w-80 h-auto" 
            : "bottom-4 w-[400px] h-[650px]"
        )}>
          <CardHeader className="p-3 border-b bg-gradient-to-r from-primary/5 to-transparent cursor-pointer" onClick={() => setIsMinimized(!isMinimized)}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-full bg-gradient-to-br from-primary to-purple-500">
                  <Brain className="w-4 h-4 text-white" />
                </div>
                <div>
                  <CardTitle className="text-base flex items-center gap-1.5">
                    Focus Assistant
                    <Sparkles className="w-3 h-3 text-yellow-500" />
                  </CardTitle>
                  <p className="text-[10px] text-muted-foreground flex items-center gap-1">
                    <div className={cn(
                      "w-1.5 h-1.5 rounded-full",
                      connectionError ? "bg-red-500" : "bg-green-500"
                    )}></div>
                    {connectionError ? 'Offline' : 'AI Online'} • Gemini Powered
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsMinimized(!isMinimized);
                  }}
                  className="h-7 w-7 hover:bg-primary/10"
                >
                  {isMinimized ? (
                    <Maximize2 className="w-3.5 h-3.5" />
                  ) : (
                    <Minimize2 className="w-3.5 h-3.5" />
                  )}
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsOpen(false);
                  }}
                  className="h-7 w-7 hover:bg-primary/10"
                >
                  <X className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>
          </CardHeader>

          {!isMinimized && (
            <>
              <CardContent className="p-0 flex-1 flex flex-col overflow-hidden">
                {/* Quick Actions */}
                <div className="p-3 border-b bg-muted/30">
                  <p className="text-xs text-muted-foreground mb-2">Quick questions:</p>
                  <div className="flex flex-wrap gap-1.5">
                    {quickActions.map((action, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        size="sm"
                        onClick={() => handleQuickAction(action.action)}
                        className="text-[11px] h-7 gap-1 px-2"
                        disabled={isLoading}
                      >
                        {action.icon}
                        {action.text}
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Messages Area */}
                <ScrollArea className="flex-1 p-3">
                  <div className="space-y-3">
                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={cn(
                          "flex gap-2 animate-in fade-in slide-in-from-bottom-2",
                          message.sender === 'user' ? 'justify-end' : 'justify-start'
                        )}
                      >
                        {message.sender === 'bot' && (
                          <div className="flex-shrink-0 w-7 h-7 rounded-full bg-gradient-to-br from-primary to-purple-500 flex items-center justify-center">
                            <Bot className="w-3.5 h-3.5 text-white" />
                          </div>
                        )}
                        <div
                          className={cn(
                            "max-w-[80%] rounded-2xl px-3 py-2 relative",
                            message.sender === 'user'
                              ? 'bg-gradient-to-r from-primary to-primary/80 text-primary-foreground rounded-br-sm shadow-sm'
                              : cn(
                                'bg-gradient-to-r from-muted to-background border rounded-bl-sm',
                                message.type === 'tip' && 'border-l-4 border-l-green-500',
                                message.type === 'insight' && 'border-l-4 border-l-blue-500',
                                message.type === 'reminder' && 'border-l-4 border-l-orange-500',
                                message.type === 'warning' && 'border-l-4 border-l-red-500'
                              )
                          )}
                        >
                          <p className="text-sm whitespace-pre-wrap leading-relaxed">
                            {message.text.split('**').map((part, index) => 
                              index % 2 === 1 ? (
                                <span key={index} className="font-semibold">{part}</span>
                              ) : (
                                part
                              )
                            )}
                          </p>
                          <p className={cn(
                            "text-[10px] mt-1.5 flex items-center gap-1.5",
                            message.sender === 'user' ? 'text-primary-foreground/70' : 'text-muted-foreground'
                          )}>
                            {message.timestamp.toLocaleTimeString([], { 
                              hour: '2-digit', 
                              minute: '2-digit' 
                            })}
                            {message.type && message.sender === 'bot' && (
                              <span className="px-1.5 py-0.5 rounded-full text-[9px] bg-primary/10 capitalize">
                                {message.type}
                              </span>
                            )}
                          </p>
                        </div>
                        {message.sender === 'user' && (
                          <div className="flex-shrink-0 w-7 h-7 rounded-full bg-gradient-to-r from-primary/20 to-primary/10 border border-primary/20 flex items-center justify-center">
                            <span className="text-[10px] font-medium text-primary">U</span>
                          </div>
                        )}
                      </div>
                    ))}
                    {isLoading && (
                      <div className="flex gap-2 justify-start animate-in fade-in">
                        <div className="flex-shrink-0 w-7 h-7 rounded-full bg-gradient-to-br from-primary to-purple-500 flex items-center justify-center">
                          <Loader2 className="w-3.5 h-3.5 text-white animate-spin" />
                        </div>
                        <div className="bg-gradient-to-r from-muted to-background rounded-2xl rounded-bl-sm px-3 py-2 border">
                          <div className="flex gap-1.5">
                            <div className="w-2 h-2 rounded-full bg-primary animate-bounce"></div>
                            <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                            <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                          </div>
                        </div>
                      </div>
                    )}
                    <div ref={messagesEndRef} />
                  </div>
                </ScrollArea>

                {/* Input Area */}
                <div className="p-3 border-t bg-background/95 backdrop-blur">
                  <div className="flex gap-2">
                    <Textarea
                      ref={inputRef}
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      onKeyDown={handleKeyPress}
                      placeholder="Ask me anything about productivity..."
                      className="flex-1 min-h-[50px] max-h-[100px] resize-none text-sm"
                      disabled={isLoading}
                    />
                    <Button
                      onClick={handleSendMessage}
                      disabled={!inputText.trim() || isLoading}
                      size="icon"
                      className="h-[50px] w-[50px] bg-gradient-to-br from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 disabled:opacity-50"
                    >
                      {isLoading ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Send className="w-4 h-4" />
                      )}
                    </Button>
                  </div>
                  <div className="flex justify-between items-center mt-2">
                    <div className="flex gap-1.5">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={clearChat}
                        className="text-[11px] h-6 gap-1 px-2"
                      >
                        <X className="w-3 h-3" />
                        Clear
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={fetchDailyTip}
                        className="text-[11px] h-6 gap-1 px-2"
                      >
                        <Sparkles className="w-3 h-3" />
                        Daily Tip
                      </Button>
                    </div>
                    <p className="text-[10px] text-muted-foreground">
                      Press Enter to send
                    </p>
                  </div>
                </div>
              </CardContent>
            </>
          )}
        </Card>
      )}
    </>
  );
};