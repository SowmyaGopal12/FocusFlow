// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Progress } from "@/components/ui/progress";
// import { Target, Trophy, Zap } from "lucide-react";

// interface DailyGoalCardProps {
//   currentPoints: number;
//   goal: number;
//   onGoalUpdate: (newGoal: number) => void;
// }

// export const DailyGoalCard = ({ currentPoints, goal, onGoalUpdate }: DailyGoalCardProps) => {
//   const progress = Math.min(Math.round((currentPoints / goal) * 100), 100);
  
//   const getRewardTier = () => {
//     if (progress >= 100) return { tier: "Gold", color: "text-yellow-500", icon: "🏆" };
//     if (progress >= 75) return { tier: "Silver", color: "text-gray-400", icon: "🥈" };
//     if (progress >= 50) return { tier: "Bronze", color: "text-amber-700", icon: "🥉" };
//     return { tier: "Beginner", color: "text-blue-400", icon: "🎯" };
//   };

//   const reward = getRewardTier();

//   return (
//     <Card>
//       <CardHeader>
//         <CardTitle className="flex items-center gap-2">
//           <Target className="h-5 w-5" />
//           Daily Focus Goal
//         </CardTitle>
//       </CardHeader>
//       <CardContent>
//         <div className="space-y-4">
//           {/* Progress Display */}
//           <div className="flex justify-between items-center">
//             <div>
//               <span className="text-2xl font-bold">{currentPoints}</span>
//               <span className="text-muted-foreground"> / {goal} points</span>
//             </div>
//             <div className={`text-lg font-semibold ${reward.color}`}>
//               {reward.icon} {reward.tier} Tier
//             </div>
//           </div>
          
//           <Progress value={progress} className="h-3" />
          
//           <div className="flex justify-between text-sm text-muted-foreground">
//             <span>{progress}% Complete</span>
//             <span>{goal - currentPoints} points to go</span>
//           </div>
          
//           {/* Points Breakdown */}
//           <div className="space-y-2 pt-4 border-t">
//             <h4 className="font-medium">How to earn points:</h4>
//             <div className="grid grid-cols-2 gap-2 text-sm">
//               <div className="flex items-center gap-2">
//                 <Zap className="h-4 w-4 text-yellow-500" />
//                 <span>Focus Session: +10 pts</span>
//               </div>
//               <div className="flex items-center gap-2">
//                 <Trophy className="h-4 w-4 text-purple-500" />
//                 <span>Goal Reached: +50 pts</span>
//               </div>
//               <div className="flex items-center gap-2">
//                 <span>🕒</span>
//                 <span>1h Focus: +20 pts</span>
//               </div>
//               <div className="flex items-center gap-2">
//                 <span>✅</span>
//                 <span>Task Complete: +5 pts</span>
//               </div>
//             </div>
//           </div>
          
//           {/* Goal Adjustment */}
//           <div className="pt-4">
//             <h4 className="font-medium mb-2">Adjust Daily Goal:</h4>
//             <div className="flex gap-2">
//               {[6, 8, 10, 12].map((target) => (
//                 <Button
//                   key={target}
//                   variant={goal === target ? "default" : "outline"}
//                   size="sm"
//                   onClick={() => onGoalUpdate(target)}
//                   className="flex-1"
//                 >
//                   {target} pts
//                 </Button>
//               ))}
//             </div>
//           </div>
//         </div>
//       </CardContent>
//     </Card>
//   );
// };


// components/DailyGoalCard.tsx - REWRITTEN AS WEEKLY OVERVIEW
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Calendar, 
  BarChart3, 
  CheckSquare, 
  Clock,
  Flame,
  Target,
  Coffee,
  Dumbbell,
  Book,
  MessageSquare,
  Pencil,
  StickyNote
} from "lucide-react";
import { cn } from "@/lib/utils";

interface HabitDay {
  date: string;
  completed: boolean;
}

interface Habit {
  id: string;
  name: string;
  icon: any;
  color: string;
  days: HabitDay[];
  streak: number;
}

// Keep the original props interface for backward compatibility
interface DailyGoalCardProps {
  currentPoints?: number;
  goal?: number;
  onGoalUpdate?: (newGoal: number) => void;
}

export const DailyGoalCard = ({ currentPoints, goal, onGoalUpdate }: DailyGoalCardProps) => {
  const [activeTab, setActiveTab] = useState("habits");
  
  // Generate dates for the week
  const generateWeekDates = () => {
    const dates = [];
    const today = new Date();
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay() + 1); // Monday
    
    for (let i = 0; i < 7; i++) {
      const date = new Date(startOfWeek);
      date.setDate(startOfWeek.getDate() + i);
      dates.push({
        date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        completed: false
      });
    }
    return dates;
  };

  const [habits, setHabits] = useState<Habit[]>([
    {
      id: "focus-session",
      name: "Focus Session",
      icon: Target,
      color: "text-blue-500",
      days: generateWeekDates(),
      streak: 3
    },
    {
      id: "exercise",
      name: "Exercise",
      icon: Dumbbell,
      color: "text-green-500",
      days: generateWeekDates(),
      streak: 5
    },
    {
      id: "reading",
      name: "Read 30min",
      icon: Book,
      color: "text-purple-500",
      days: generateWeekDates(),
      streak: 2
    },
    {
      id: "meditation",
      name: "Meditation",
      icon: Coffee,
      color: "text-orange-500",
      days: generateWeekDates(),
      streak: 7
    },
    {
      id: "journaling",
      name: "Journaling",
      icon: Pencil,
      color: "text-pink-500",
      days: generateWeekDates(),
      streak: 4
    },
    {
      id: "no-social-media",
      name: "No Social Media",
      icon: MessageSquare,
      color: "text-red-500",
      days: generateWeekDates(),
      streak: 1
    }
  ]);

  const toggleHabitDay = (habitId: string, dayIndex: number) => {
    setHabits(habits.map(habit => {
      if (habit.id === habitId) {
        const newDays = [...habit.days];
        newDays[dayIndex] = {
          ...newDays[dayIndex],
          completed: !newDays[dayIndex].completed
        };
        
        // Update streak
        let streak = 0;
        for (let i = newDays.length - 1; i >= 0; i--) {
          if (newDays[i].completed) streak++;
          else break;
        }
        
        return { ...habit, days: newDays, streak };
      }
      return habit;
    }));
  };

  const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const totalHabits = habits.length;
  const completedToday = habits.filter(h => h.days[new Date().getDay() - 1]?.completed).length;
  const completionRate = Math.round((completedToday / totalHabits) * 100);

  // Chart data for weekly progress
  const weeklyData = weekDays.map((day, index) => ({
    day,
    completed: habits.reduce((sum, habit) => 
      sum + (habit.days[index]?.completed ? 1 : 0), 0
    ),
    total: totalHabits
  }));

  return (
    <Card className="col-span-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Week Overview
          </CardTitle>
          <div className="flex items-center gap-2">
            <div className="text-sm text-muted-foreground">
              Today: <span className="font-bold text-foreground">{completedToday}/{totalHabits}</span>
            </div>
            <Button variant="outline" size="sm">
              <StickyNote className="h-4 w-4 mr-2" />
              Notes
            </Button>
          </div>
        </div>
      </CardHeader>
      
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="habits" className="flex items-center gap-2">
              <CheckSquare className="h-4 w-4" />
              Log Habits
            </TabsTrigger>
            <TabsTrigger value="chart" className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              Weekly Progress Chart
            </TabsTrigger>
          </TabsList>

          {/* HABITS TAB */}
          <TabsContent value="habits" className="space-y-4">
            {/* Header Row */}
            <div className="grid grid-cols-[200px_1fr_auto] gap-4 pb-2 border-b">
              <div className="flex items-center gap-2 text-sm font-medium">
                <Calendar className="h-4 w-4" />
                Date
              </div>
              <div className="flex items-center gap-2 text-sm font-medium">
                <Progress value={0} className="h-2 w-20 invisible" />
                Progress Bar
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  {[
                    { icon: Target, label: "Focus" },
                    { icon: Clock, label: "Time" },
                    { icon: Flame, label: "Streak" },
                    { icon: Coffee, label: "Break" },
                    { icon: Dumbbell, label: "Exercise" },
                    { icon: MessageSquare, label: "Social" },
                    { icon: Book, label: "Read" },
                    { icon: Pencil, label: "Write" },
                    { icon: CheckSquare, label: "Tasks" },
                    { icon: StickyNote, label: "Notes" }
                  ].map((item, idx) => (
                    <button
                      key={idx}
                      className="p-1 hover:bg-muted rounded transition-colors"
                      title={item.label}
                    >
                      <item.icon className="h-4 w-4 text-muted-foreground" />
                    </button>
                  ))}
                </div>
                <div className="text-sm font-medium min-w-[100px]">Daily Status</div>
              </div>
            </div>

            {/* Habit Rows */}
            {weekDays.map((day, dayIndex) => {
              const date = new Date();
              date.setDate(date.getDate() - date.getDay() + dayIndex + 1);
              const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
              
              const dayCompletion = habits.reduce((sum, habit) => 
                sum + (habit.days[dayIndex]?.completed ? 1 : 0), 0
              );
              const dayProgress = Math.round((dayCompletion / totalHabits) * 100);

              return (
                <div 
                  key={dayIndex}
                  className="grid grid-cols-[200px_1fr_auto] gap-4 items-center py-2 hover:bg-muted/50 rounded-lg transition-colors"
                >
                  {/* Date */}
                  <div className="text-sm">
                    {dateStr}
                  </div>

                  {/* Progress Bar */}
                  <div className="flex items-center gap-2">
                    <Progress value={dayProgress} className="h-2 flex-1" />
                    <span className="text-xs text-muted-foreground w-8">{dayProgress}%</span>
                  </div>

                  {/* Checkboxes and Status */}
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      {habits.slice(0, 10).map((habit, habitIndex) => (
                        <button
                          key={habitIndex}
                          onClick={() => toggleHabitDay(habit.id, dayIndex)}
                          className={cn(
                            "w-5 h-5 rounded border-2 transition-all hover:scale-110",
                            habit.days[dayIndex]?.completed
                              ? "bg-primary border-primary"
                              : "border-muted-foreground/30 hover:border-primary/50"
                          )}
                          title={habit.name}
                        >
                          {habit.days[dayIndex]?.completed && (
                            <CheckSquare className="w-full h-full text-primary-foreground" />
                          )}
                        </button>
                      ))}
                    </div>
                    
                    {/* Daily Status Button */}
                    <Button
                      variant={dayProgress === 100 ? "default" : "outline"}
                      size="sm"
                      className="text-xs h-7 min-w-[100px]"
                    >
                      {dayProgress === 100 ? "✓ Complete" : "Start logging"}
                    </Button>
                  </div>
                </div>
              );
            })}

            {/* Average Row */}
            <div className="grid grid-cols-[200px_1fr_auto] gap-4 items-center pt-2 border-t">
              <div className="text-sm font-medium">AVERAGE</div>
              <div className="flex gap-2">
                {weekDays.map((day, idx) => {
                  const avg = weeklyData[idx].completed;
                  return (
                    <div key={idx} className="flex-1 text-center text-sm">
                      {avg}
                    </div>
                  );
                })}
              </div>
              <div className="min-w-[100px]"></div>
            </div>
          </TabsContent>

          {/* CHART TAB */}
          <TabsContent value="chart" className="space-y-4">
            <div className="h-64 flex items-end justify-between gap-2 border-b pb-4">
              {weeklyData.map((data, index) => {
                const height = (data.completed / data.total) * 100;
                return (
                  <div key={index} className="flex-1 flex flex-col items-center gap-2">
                    <div className="text-xs font-medium text-muted-foreground">
                      {data.completed}/{data.total}
                    </div>
                    <div className="w-full bg-muted rounded-t-lg relative h-48 flex items-end">
                      <div 
                        className="w-full bg-primary rounded-t-lg transition-all duration-500"
                        style={{ height: `${height}%` }}
                      />
                    </div>
                    <div className="text-sm font-medium">{data.day}</div>
                  </div>
                );
              })}
            </div>

            {/* Habit Stats */}
            <div className="grid grid-cols-3 gap-4">
              {habits.map((habit) => {
                const completed = habit.days.filter(d => d.completed).length;
                const progress = Math.round((completed / 7) * 100);
                
                return (
                  <div key={habit.id} className="p-4 border rounded-lg space-y-2">
                    <div className="flex items-center gap-2">
                      <habit.icon className={cn("h-5 w-5", habit.color)} />
                      <span className="font-medium text-sm">{habit.name}</span>
                    </div>
                    <Progress value={progress} className="h-2" />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>{completed}/7 days</span>
                      <span className="flex items-center gap-1">
                        <Flame className="h-3 w-3 text-orange-500" />
                        {habit.streak} streak
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};