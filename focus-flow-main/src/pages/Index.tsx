// // Update your imports
// import { Header } from "@/components/Header";
// import { FocusScore } from "@/components/FocusScore";
// import { FocusTimer } from "@/components/FocusTimer";
// import { ScreenTimeChart } from "@/components/ScreenTimeChart";
// import { AppUsageList } from "@/components/AppUsageList";
// import { StatsGrid } from "@/components/StatsGrid";
// import { InsightsPanel } from "@/components/InsightsPanel";
// import { QuickActions } from "@/components/QuickActions";
// import { WebsiteBlockingSettings } from "@/components/WebsiteBlockingSettings";
// import { WeeklyOverview } from "@/components/WeeklyOverview";
// import { NudgeDemo } from "@/components/NudgeToast";
// import { ChatbotWidget } from "@/components/ChatbotWidget"; // Add this import
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Sparkles } from "lucide-react";
// import { useEffect, useState } from "react";

// const Index = () => {
//   const [focusScore, setFocusScore] = useState<number | null>(null);
//   const [delta, setDelta] = useState<number>(0);

//   useEffect(() => {
//     fetch("http://localhost:8000/focus-score")
//       .then((res) => res.json())
//       .then((data) => {
//         setFocusScore(data.score);
//         setDelta(data.delta);
//       })
//       .catch(console.error);
//   }, []);

//   return (
//     <div className="min-h-screen bg-gradient-hero relative">
//       <Header />
      
//       <main className="container mx-auto px-4 py-8">
//         {/* Hero Section */}
//         <section className="mb-8 animate-fade-in">
//           <div className="flex flex-col lg:flex-row items-center gap-8 mb-8">
//             {/* Welcome message */}
//             <div className="flex-1 text-center lg:text-left">
//               <h1 className="font-display text-3xl lg:text-4xl font-bold mb-3">
//                 Good Afternoon Sowmya 🌸✨
//               </h1>
//               <p className="text-muted-foreground text-lg max-w-xl">
//                 You're having a productive day. Keep up the great focus!
//                 <span className="block text-sm text-primary mt-1">
//                   💡 Need help? Ask the AI Focus Assistant in the chat!
//                 </span>
//               </p>
//             </div>
            
//             {/* Focus Score */}
//             <Card variant="elevated" className="p-6">
//               <div className="flex items-center gap-6">
//                 {focusScore !== null && (
//                   <FocusScore score={focusScore} size="lg" />
//                 )}
//                 <div className="text-left">
//                   <h3 className="font-display text-lg font-semibold mb-1">Today's Focus Score</h3>
//                   <p className="text-sm text-muted-foreground mb-3">Based on focus time & patterns</p>
//                   <div className="flex items-center gap-2 text-sm text-success">
//                     <Sparkles className="w-4 h-4" />
//                     <span>
//                       {delta >= 0 ? "+" : ""}
//                       {delta} points from yesterday
//                     </span>
//                   </div>
//                 </div>
//               </div>
//             </Card>
//           </div>
//         </section>

//         {/* Stats Grid */}
//         <section className="mb-8 animate-slide-in-bottom" style={{ animationDelay: "0.1s" }}>
//           <StatsGrid />
//         </section>

//         {/* Main Content Grid */}
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
//           {/* Left Column - Timer, Quick Actions & Website Blocking */}
//           <div className="space-y-6 animate-slide-in-bottom" style={{ animationDelay: "0.2s" }}>
//             <FocusTimer />
//             <QuickActions />
//             <WebsiteBlockingSettings />
//           </div>

//           {/* Center Column - Charts */}
//           <div className="lg:col-span-2 space-y-6 animate-slide-in-bottom" style={{ animationDelay: "0.3s" }}>
//             <ScreenTimeChart />
//             <WeeklyOverview />
//           </div>
//         </div>

//         {/* Bottom Section */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-slide-in-bottom" style={{ animationDelay: "0.4s" }}>
//           <AppUsageList />
//           <InsightsPanel />
//         </div>
//       </main>

//       {/* Nudge Toast Demo */}
//       <NudgeDemo />

//       {/* Add Chatbot Widget */}
//       <ChatbotWidget />
//     </div>
//   );
// };

// export default Index;


// // pages/Index.tsx - Updated
// import { Header } from "@/components/Header";
// import { FocusScore } from "@/components/FocusScore";
// import { FocusTimer } from "@/components/FocusTimer";
// import { ScreenTimeChart } from "@/components/ScreenTimeChart";
// import { AppUsageList } from "@/components/AppUsageList";
// import { StatsGrid } from "@/components/StatsGrid";
// import { InsightsPanel } from "@/components/InsightsPanel";
// import { QuickActions } from "@/components/QuickActions";
// import { WebsiteBlockingSettings } from "@/components/WebsiteBlockingSettings";
// import { WeeklyOverview } from "@/components/WeeklyOverview";
// import { NudgeDemo } from "@/components/NudgeToast";
// import { ChatbotWidget } from "@/components/ChatbotWidget";
// import { DailyGoalCard } from "@/components/DailyGoalCard";
// import { Card, CardContent } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Sparkles, Target, Moon, Sun } from "lucide-react";
// import { useEffect, useState } from "react";

// const Index = () => {
//   const [focusScore, setFocusScore] = useState<number | null>(null);
//   const [delta, setDelta] = useState<number>(0);
//   const [dailyPoints, setDailyPoints] = useState<number>(0);
//   const [dailyGoal, setDailyGoal] = useState<number>(8);
//   const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
//     // Check localStorage or system preference on initial load
//     if (typeof window !== 'undefined') {
//       const savedTheme = localStorage.getItem('theme');
//       const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
//       return savedTheme === 'dark' || (!savedTheme && prefersDark);
//     }
//     return false;
//   });

//   // Initialize dark mode on mount
//   useEffect(() => {
//     if (isDarkMode) {
//       document.documentElement.classList.add('dark');
//     } else {
//       document.documentElement.classList.remove('dark');
//     }
//   }, [isDarkMode]);

//   useEffect(() => {
//     fetch("http://localhost:8000/focus-score")
//       .then((res) => res.json())
//       .then((data) => {
//         setFocusScore(data.score);
//         setDelta(data.delta);
//         setDailyPoints(data.dailyPoints || 0);
//         setDailyGoal(data.dailyGoal || 8);
//       })
//       .catch(console.error);
//   }, []);

//   const progressPercentage = Math.min(Math.round((dailyPoints / dailyGoal) * 100), 100);

//   const toggleDarkMode = () => {
//     const newDarkMode = !isDarkMode;
//     setIsDarkMode(newDarkMode);
    
//     if (newDarkMode) {
//       document.documentElement.classList.add('dark');
//       localStorage.setItem('theme', 'dark');
//     } else {
//       document.documentElement.classList.remove('dark');
//       localStorage.setItem('theme', 'light');
//     }
//   };

//   const updateDailyGoal = (newGoal: number) => {
//     setDailyGoal(newGoal);
//     fetch("http://localhost:8000/update-daily-goal", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ goal: newGoal }),
//     }).catch(console.error);
//   };

//   return (
//     <div className={`min-h-screen ${isDarkMode ? 'dark bg-gray-900' : 'bg-gradient-to-br from-blue-50 to-indigo-50'} relative transition-all duration-300`}>
//       <Header />
      
//       <main className="container mx-auto px-4 py-8">
//         {/* Hero Section */}
//         <section className="mb-8 animate-fade-in">
//           <div className="flex flex-col lg:flex-row items-center gap-8 mb-8">
//             {/* Welcome message */}
//             <div className="flex-1 text-center lg:text-left">
//               <div className="flex items-center justify-between mb-4">
//                 <h1 className="font-display text-3xl lg:text-4xl font-bold dark:text-white">
//                   Good Afternoon Sowmya 🌸✨
//                 </h1>
//                 <Button
//                   variant="ghost"
//                   size="icon"
//                   onClick={toggleDarkMode}
//                   className="rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
//                   aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
//                 >
//                   {isDarkMode ? (
//                     <Sun className="h-5 w-5 text-yellow-500" />
//                   ) : (
//                     <Moon className="h-5 w-5 text-gray-700 dark:text-gray-300" />
//                   )}
//                 </Button>
//               </div>
//               <p className="text-muted-foreground dark:text-gray-300 text-lg max-w-xl">
//                 You're having a productive day. Keep up the great focus!
//                 <span className="block text-sm text-primary dark:text-blue-400 mt-1">
//                   💡 Need help? Ask the AI Focus Assistant in the chat!
//                 </span>
//               </p>
//             </div>
            
//             {/* Focus Score */}
//             <Card className="p-6 dark:bg-gray-800 dark:border-gray-700 shadow-lg">
//               <div className="flex items-center gap-6">
//                 {focusScore !== null && (
//                   <FocusScore score={focusScore} size="lg" />
//                 )}
//                 <div className="text-left">
//                   <h3 className="font-display text-lg font-semibold mb-1 dark:text-white">Today's Focus Score</h3>
//                   <p className="text-sm text-muted-foreground dark:text-gray-400 mb-3">Based on focus time & patterns</p>
//                   <div className={`flex items-center gap-2 text-sm ${delta >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
//                     <Sparkles className="w-4 h-4" />
//                     <span>
//                       {delta >= 0 ? "+" : ""}
//                       {delta} points from yesterday
//                     </span>
//                   </div>
//                 </div>
//               </div>
//             </Card>
//           </div>

//           {/* Daily Goal Progress Bar */}
//           <Card className="mb-6 dark:bg-gray-800 dark:border-gray-700 animate-slide-in-bottom" style={{ animationDelay: "0.1s" }}>
//             <CardContent className="pt-6">
//               <div className="flex items-center justify-between mb-4">
//                 <div className="flex items-center gap-3">
//                   <Target className="h-5 w-5 text-primary dark:text-blue-400" />
//                   <div>
//                     <h3 className="font-semibold dark:text-white">Daily Focus Goal</h3>
//                     <p className="text-sm text-muted-foreground dark:text-gray-400">
//                       {dailyPoints} / {dailyGoal} points earned today
//                     </p>
//                   </div>
//                 </div>
//                 <div className="text-right">
//                   <span className="text-2xl font-bold text-primary dark:text-blue-400">{progressPercentage}%</span>
//                   <p className="text-sm text-muted-foreground dark:text-gray-400">Complete</p>
//                 </div>
//               </div>
              
//               {/* Progress Bar */}
//               <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 mb-4">
//                 <div 
//                   className="bg-gradient-to-r from-blue-500 to-purple-500 dark:from-blue-400 dark:to-purple-400 h-3 rounded-full transition-all duration-500"
//                   style={{ width: `${progressPercentage}%` }}
//                 ></div>
//               </div>
              
//               <div className="flex justify-between text-sm text-muted-foreground dark:text-gray-400 mb-4">
//                 <span>Points Earned: {dailyPoints}</span>
//                 <span>Goal: {dailyGoal} points</span>
//               </div>
              
//               {/* Goal Adjustment Buttons */}
//               <div className="flex gap-2">
//                 <Button 
//                   variant="outline" 
//                   size="sm"
//                   onClick={() => updateDailyGoal(Math.max(4, dailyGoal - 1))}
//                   className="flex-1 dark:border-gray-600 dark:text-gray-300"
//                 >
//                   Decrease Goal (-1)
//                 </Button>
//                 <Button 
//                   variant="outline" 
//                   size="sm"
//                   onClick={() => updateDailyGoal(dailyGoal + 1)}
//                   className="flex-1 dark:border-gray-600 dark:text-gray-300"
//                 >
//                   Increase Goal (+1)
//                 </Button>
//               </div>
//             </CardContent>
//           </Card>
//         </section>

//         {/* Stats Grid */}
//         <section className="mb-8 animate-slide-in-bottom" style={{ animationDelay: "0.2s" }}>
//           <StatsGrid dailyPoints={dailyPoints} dailyGoal={dailyGoal} />
//         </section>

//         {/* Main Content Grid */}
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
//           {/* Left Column - Timer, Quick Actions & Website Blocking */}
//           <div className="space-y-6 animate-slide-in-bottom" style={{ animationDelay: "0.3s" }}>
//             <FocusTimer 
//               onSessionComplete={(pointsEarned) => {
//                 setDailyPoints(prev => prev + pointsEarned);
//               }}
//             />
//             <QuickActions />
//             <WebsiteBlockingSettings />
//           </div>

//           {/* Center Column - Charts */}
//           <div className="lg:col-span-2 space-y-6 animate-slide-in-bottom" style={{ animationDelay: "0.4s" }}>
//             <ScreenTimeChart />
//             <WeeklyOverview dailyPoints={dailyPoints} />
//           </div>
//         </div>

//         {/* Weekly Habit Tracker - Full Width */}
//         <section className="mb-8 animate-slide-in-bottom" style={{ animationDelay: "0.5s" }}>
//           <DailyGoalCard 
//             currentPoints={dailyPoints}
//             goal={dailyGoal}
//             onGoalUpdate={updateDailyGoal}
//           />
//         </section>

//         {/* Bottom Section */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-slide-in-bottom" style={{ animationDelay: "0.6s" }}>
//           <AppUsageList />
//           <InsightsPanel dailyGoal={dailyGoal} currentPoints={dailyPoints} />
//         </div>
//       </main>

//       {/* Nudge Toast Demo */}
//       <NudgeDemo />

//       {/* Chatbot Widget with Focus Score */}
//       <ChatbotWidget focusScore={focusScore} />
//     </div>
//   );
// };

// export default Index;


// pages/Index.tsx - Updated (without daily focus)
import { Header } from "@/components/Header";
import { FocusScore } from "@/components/FocusScore";
import { FocusTimer } from "@/components/FocusTimer";
import { ScreenTimeChart } from "@/components/ScreenTimeChart";
import { AppUsageList } from "@/components/AppUsageList";
import { StatsGrid } from "@/components/StatsGrid";
import { InsightsPanel } from "@/components/InsightsPanel";
import { QuickActions } from "@/components/QuickActions";
import { WebsiteBlockingSettings } from "@/components/WebsiteBlockingSettings";
import { WeeklyOverview } from "@/components/WeeklyOverview";
import { NudgeDemo } from "@/components/NudgeToast";
import { ChatbotWidget } from "@/components/ChatbotWidget";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sparkles, Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

const Index = () => {
  const [focusScore, setFocusScore] = useState<number | null>(null);
  const [delta, setDelta] = useState<number>(0);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    // Check localStorage or system preference on initial load
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('theme');
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      return savedTheme === 'dark' || (!savedTheme && prefersDark);
    }
    return false;
  });

  // Initialize dark mode on mount
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  useEffect(() => {
    fetch("http://localhost:8000/focus-score")
      .then((res) => res.json())
      .then((data) => {
        setFocusScore(data.score);
        setDelta(data.delta);
      })
      .catch(console.error);
  }, []);

  const toggleDarkMode = () => {
    const newDarkMode = !isDarkMode;
    setIsDarkMode(newDarkMode);
    
    if (newDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  return (
    <div className={`min-h-screen ${isDarkMode ? 'dark bg-gray-900' : 'bg-gradient-to-br from-blue-50 to-indigo-50'} relative transition-all duration-300`}>
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <section className="mb-8 animate-fade-in">
          <div className="flex flex-col lg:flex-row items-center gap-8 mb-8">
            {/* Welcome message */}
            <div className="flex-1 text-center lg:text-left">
              <div className="flex items-center justify-between mb-4">
                <h1 className="font-display text-3xl lg:text-4xl font-bold dark:text-white">
                  Good Afternoon Sowmya 🌸✨
                </h1>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={toggleDarkMode}
                  className="rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                  aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
                >
                  {isDarkMode ? (
                    <Sun className="h-5 w-5 text-yellow-500" />
                  ) : (
                    <Moon className="h-5 w-5 text-gray-700 dark:text-gray-300" />
                  )}
                </Button>
              </div>
              <p className="text-muted-foreground dark:text-gray-300 text-lg max-w-xl">
                You're having a productive day. Keep up the great focus!
                <span className="block text-sm text-primary dark:text-blue-400 mt-1">
                  💡 Need help? Ask the AI Focus Assistant in the chat!
                </span>
              </p>
            </div>
            
            {/* Focus Score */}
            <Card className="p-6 dark:bg-gray-800 dark:border-gray-700 shadow-lg">
              <div className="flex items-center gap-6">
                {focusScore !== null && (
                  <FocusScore score={focusScore} size="lg" />
                )}
                <div className="text-left">
                  <h3 className="font-display text-lg font-semibold mb-1 dark:text-white">Today's Focus Score</h3>
                  <p className="text-sm text-muted-foreground dark:text-gray-400 mb-3">Based on focus time & patterns</p>
                  <div className={`flex items-center gap-2 text-sm ${delta >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                    <Sparkles className="w-4 h-4" />
                    <span>
                      {delta >= 0 ? "+" : ""}
                      {delta} points from yesterday
                    </span>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* Stats Grid */}
        <section className="mb-8 animate-slide-in-bottom" style={{ animationDelay: "0.2s" }}>
          <StatsGrid />
        </section>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Left Column - Timer, Quick Actions & Website Blocking */}
          <div className="space-y-6 animate-slide-in-bottom" style={{ animationDelay: "0.3s" }}>
            <FocusTimer />
            <QuickActions />
            <WebsiteBlockingSettings />
          </div>

          {/* Center Column - Charts */}
          <div className="lg:col-span-2 space-y-6 animate-slide-in-bottom" style={{ animationDelay: "0.4s" }}>
            <ScreenTimeChart />
            <WeeklyOverview />
          </div>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-slide-in-bottom" style={{ animationDelay: "0.5s" }}>
          <AppUsageList />
          <InsightsPanel />
        </div>
      </main>

      {/* Nudge Toast Demo */}
      <NudgeDemo />

      {/* Chatbot Widget with Focus Score */}
      <ChatbotWidget focusScore={focusScore} />
    </div>
  );
};

export default Index;