from datetime import datetime
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Dict, List, Optional
import google.generativeai as genai
import os
import json
from collections import defaultdict

app = FastAPI()

# CORS Configuration
origins = [
    "http://localhost:8080",
    "localhost:8080",
    "chrome-extension://*", 
    "http://localhost:*"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

# Pydantic Models
class UsageRecord(BaseModel):
    site: str
    timeSpentMs: int
    timestamp: int

class BatchRecords(BaseModel):
    records: List[UsageRecord]

class ActionState(BaseModel):
    action_id: str
    is_active: bool

class UserSettings(BaseModel):
    focus_mode: bool = True
    do_not_disturb: bool = False
    app_limits: bool = False
    break_alerts: bool = False

class ChatMessage(BaseModel):
    message: str
    user_id: Optional[str] = "default"
    context: Optional[dict] = {}

class ChatResponse(BaseModel):
    response: str
    suggestions: List[str] = []
    type: str = "general"
    confidence: float = 0.0
    follow_up_questions: List[str] = []

class ChatHistoryResponse(BaseModel):
    messages: List[dict]
    total: int

# In-memory storage
usage_data = []
user_settings = {
    "default_user": UserSettings(
        focus_mode=True,
        do_not_disturb=False,
        app_limits=False,
        break_alerts=False
    )
}
chat_history = {}

# Configure Gemini AI - Using gemini-2.5-flash
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "AIzaSyBo2DHrTr37O3YIK95iX4kZWWf_IOrSA7w")
genai.configure(api_key=GEMINI_API_KEY)

# Try different model names in order of preference
def get_gemini_model():
    """Get the appropriate Gemini model"""
    model_names_to_try = [
        "gemini-2.5-flash",  # Primary model
        "gemini-2.0-flash",  # Fallback
        "gemini-1.5-flash",  # Another fallback
        "gemini-1.0-pro"     # Last resort
    ]
    
    try:
        available_models = [m.name for m in genai.list_models()]
        print(f"Available Gemini models: {available_models}")
        
        for model_name in model_names_to_try:
            full_model_name = f"models/{model_name}"
            if full_model_name in available_models:
                print(f"✅ Using model: {full_model_name}")
                return genai.GenerativeModel(full_model_name)
        
        # If none of our preferred models are available, use the first available
        for model in genai.list_models():
            if 'generateContent' in model.supported_generation_methods:
                print(f"⚠️ Fallback to: {model.name}")
                return genai.GenerativeModel(model.name)
        
        raise Exception("No Gemini models available")
        
    except Exception as e:
        print(f"Error getting Gemini model: {str(e)}")
        return None

# Initialize model
model = get_gemini_model()

if not model:
    print("⚠️ Gemini model not initialized - chatbot will use fallback responses")

# Category mapping for sites
SITE_CATEGORIES = {
    "productive": ["github.com", "stackoverflow.com", "docs.google.com", "notion.so", 
                   "code.visualstudio.com", "figma.com", "linkedin.com", "medium.com"],
    "distracting": ["instagram.com", "facebook.com", "twitter.com", "x.com", 
                    "youtube.com", "tiktok.com", "reddit.com", "netflix.com"],
    "neutral": ["gmail.com", "slack.com", "discord.com", "teams.microsoft.com"]
}

# Focus Assistant System Prompt
FOCUS_ASSISTANT_SYSTEM_PROMPT = """You are FocusFlow AI Assistant, an expert productivity coach and focus specialist.

**ROLE**: You help users improve their productivity, concentration, and digital wellbeing.

**CORE PRINCIPLES**:
1. Be supportive, encouraging, and non-judgmental
2. Provide actionable, practical advice
3. Use evidence-based productivity techniques
4. Personalize responses based on user context

**EXPERTISE AREAS**:
- Focus techniques (Pomodoro, Time Blocking, Deep Work)
- Time management strategies
- Distraction management
- Digital wellbeing
- Goal setting and achievement
- Learning plans and skill development
- Stress management and work-life balance
- Habit formation and breaking procrastination

**RESPONSE GUIDELINES**:
1. Acknowledge the user's question/concern
2. Provide detailed, actionable recommendations
3. Use bullet points or numbered lists for clarity
4. Be thorough but concise
5. Use emojis sparingly for engagement

**TONE**: Professional yet friendly, motivational, clear and helpful."""

# ==================== HELPER FUNCTIONS ====================

def categorize_site(site: str) -> str:
    """Categorize a site based on domain"""
    site_lower = site.lower()
    for category, sites in SITE_CATEGORIES.items():
        if any(known_site in site_lower for known_site in sites):
            return category
    return "neutral"

def format_time(ms: int) -> str:
    """Convert milliseconds to human readable format"""
    seconds = ms / 1000
    hours = int(seconds // 3600)
    minutes = int((seconds % 3600) // 60)
    
    if hours > 0:
        return f"{hours}h {minutes}m"
    else:
        return f"{minutes}m"

def analyze_usage_patterns():
    """Analyze usage patterns from stored data"""
    if not usage_data:
        return None
    
    total_time = sum(record["timeSpentMs"] for record in usage_data)
    site_times = defaultdict(int)
    category_times = defaultdict(int)
    hourly_usage = defaultdict(int)
    
    for record in usage_data:
        site = record["site"]
        time_ms = record["timeSpentMs"]
        timestamp = record["timestamp"]
        
        site_times[site] += time_ms
        category = categorize_site(site)
        category_times[category] += time_ms
        
        hour = datetime.fromtimestamp(timestamp / 1000).hour
        hourly_usage[hour] += time_ms
    
    # Find peak productivity hours
    peak_hours = sorted(hourly_usage.items(), key=lambda x: x[1], reverse=True)[:3]
    peak_hour_range = f"{peak_hours[0][0]}:00 - {peak_hours[-1][0]}:00" if peak_hours else "N/A"
    
    # Calculate focus score
    productive_time = category_times.get("productive", 0)
    distracting_time = category_times.get("distracting", 0)
    focus_score = int((productive_time / (total_time or 1)) * 100)
    
    return {
        "total_time_ms": total_time,
        "total_time_formatted": format_time(total_time),
        "focus_score": focus_score,
        "productive_time_ms": productive_time,
        "distracting_time_ms": distracting_time,
        "site_times": dict(site_times),
        "category_times": dict(category_times),
        "peak_hours": peak_hour_range,
        "total_sites_visited": len(site_times)
    }

async def generate_gemini_response(prompt: str, max_tokens: int = 1024) -> str:
    """Generate response using Gemini AI with improved error handling"""
    if not model:
        return "I'm currently using fallback mode. I can still help with basic productivity tips!"
    
    try:
        response = model.generate_content(
            prompt,
            generation_config=genai.types.GenerationConfig(
                max_output_tokens=max_tokens,
                temperature=0.7,
                top_p=0.9,
                top_k=40
            )
        )
        
        if response and response.text:
            return response.text.strip()
        else:
            print("⚠️ Empty response from Gemini")
            return "I apologize, but I couldn't generate a proper response. Could you rephrase your question?"
            
    except Exception as e:
        print(f"Gemini API error: {str(e)}")
        # Return fallback message
        fallback_responses = [
            "I'm here to help with productivity tips! Try the Pomodoro technique: 25 minutes work, 5 minutes break.",
            "For better focus, minimize distractions by using website blocking features during work sessions.",
            "Your focus improves with consistent work patterns. Try scheduling similar tasks at the same time each day.",
            "Remember to take regular breaks! The 20-20-20 rule helps reduce eye strain."
        ]
        import random
        return random.choice(fallback_responses)

def get_action_message(action_id: str, is_active: bool) -> str:
    """Get descriptive message for action state change"""
    messages = {
        "focus-mode": {
            True: "Focus mode enabled. Distracting apps are now blocked.",
            False: "Focus mode disabled. All apps are now accessible."
        },
        "dnd": {
            True: "Do Not Disturb enabled. Notifications are silenced.",
            False: "Do Not Disturb disabled. Notifications are restored."
        },
        "app-limits": {
            True: "App limits enabled. Time restrictions are now active.",
            False: "App limits disabled. Time restrictions removed."
        },
        "break-reminder": {
            True: "Break alerts enabled. You'll be reminded every 20 minutes.",
            False: "Break alerts disabled. No more break reminders."
        }
    }
    return messages.get(action_id, {}).get(is_active, "Action state changed")

# ==================== USAGE TRACKING ENDPOINTS ====================

@app.post("/api/usage")
async def record_usage(record: UsageRecord):
    """Record a single usage record"""
    try:
        dt = datetime.fromtimestamp(record.timestamp / 1000)
        
        usage_data.append({
            "site": record.site,
            "timeSpentMs": record.timeSpentMs,
            "timestamp": record.timestamp,
            "datetime": dt.isoformat(),
            "timeSpentSeconds": record.timeSpentMs / 1000,
            "category": categorize_site(record.site)
        })
        
        print(f"✅ Recorded: {record.site} - {format_time(record.timeSpentMs)} at {dt}")
        
        return {
            "status": "success",
            "message": "Usage recorded",
            "record": record.dict()
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/usage/batch")
async def record_batch_usage(batch: BatchRecords):
    """Record multiple usage records at once"""
    try:
        for record in batch.records:
            dt = datetime.fromtimestamp(record.timestamp / 1000)
            usage_data.append({
                "site": record.site,
                "timeSpentMs": record.timeSpentMs,
                "timestamp": record.timestamp,
                "datetime": dt.isoformat(),
                "timeSpentSeconds": record.timeSpentMs / 1000,
                "category": categorize_site(record.site)
            })
        
        print(f"✅ Batch recorded: {len(batch.records)} records")
        
        return {
            "status": "success",
            "message": f"{len(batch.records)} records recorded",
            "count": len(batch.records)
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/usage")
async def get_all_usage():
    """Get all usage records"""
    return {
        "status": "success",
        "count": len(usage_data),
        "data": usage_data
    }

@app.get("/api/usage/summary")
async def get_usage_summary():
    """Get summarized usage by site"""
    summary = {}
    for record in usage_data:
        site = record["site"]
        if site not in summary:
            summary[site] = {
                "totalTimeMs": 0,
                "totalTimeSeconds": 0,
                "visits": 0,
                "category": record["category"]
            }
        summary[site]["totalTimeMs"] += record["timeSpentMs"]
        summary[site]["totalTimeSeconds"] += record["timeSpentMs"] / 1000
        summary[site]["visits"] += 1
    
    return {
        "status": "success",
        "summary": summary
    }

@app.delete("/api/usage")
async def clear_usage():
    """Clear all usage data"""
    global usage_data
    count = len(usage_data)
    usage_data = []
    return {
        "status": "success",
        "message": f"Cleared {count} records"
    }

@app.get("/api/time/records")
async def get_time_records():
    """Endpoint for getting all time records (for Chrome extension)"""
    return await get_all_usage()

# ==================== DASHBOARD DATA ENDPOINTS ====================

@app.get("/focus-score")
async def get_focus_score():
    """Calculate real-time focus score from actual data"""
    patterns = analyze_usage_patterns()
    if not patterns:
        return {"score": 78, "delta": 8}
    
    return {
        "score": patterns['focus_score'],
        "delta": 8  # Could calculate by comparing with yesterday
    }

@app.get("/get-stats")
async def get_stats():
    """Get real-time statistics from actual usage data"""
    patterns = analyze_usage_patterns()
    
    if not patterns:
        return {
            "focusTime": "4h 32m",
            "screenTime": "6h 10m",
            "focusSession": "5 sessions",
            "distractions": "12",
            "peakHours": "10 AM - 1 PM",
            "dailyGoals": "80% completed"
        }
    
    sessions = len(set(r["site"] for r in usage_data))
    distractions = len([r for r in usage_data if r["category"] == "distracting"])
    
    return {
        "focusTime": format_time(patterns['productive_time_ms']),
        "screenTime": patterns['total_time_formatted'],
        "focusSession": f"{sessions} sessions",
        "distractions": str(distractions),
        "peakHours": patterns['peak_hours'],
        "dailyGoals": f"{min(100, patterns['focus_score'])}% completed"
    }

# @app.get("/focus-chart")
# async def get_focus_chart():
#     """Generate hourly focus chart from actual data"""
#     hourly_data = defaultdict(lambda: {"focus": 0, "distraction": 0})
    
#     for record in usage_data:
#         hour = datetime.fromtimestamp(record["timestamp"] / 1000).hour
#         time_minutes = record["timeSpentMs"] / 60000
        
#         if record["category"] == "productive":
#             hourly_data[hour]["focus"] += time_minutes
#         elif record["category"] == "distracting":
#             hourly_data[hour]["distraction"] += time_minutes
    
#     time_slots = ["6am", "8am", "10am", "12pm", "2pm", "4pm", "6pm", "8pm"]
#     hours = [6, 8, 10, 12, 14, 16, 18, 20]
    
#     chart_data = []
#     for i, time_slot in enumerate(time_slots):
#         hour = hours[i]
#         chart_data.append({
#             "time": time_slot,
#             "focus": int(hourly_data[hour]["focus"]),
#             "distraction": int(hourly_data[hour]["distraction"])
#         })
    
#     return chart_data

@app.get("/focus-chart")
async def get_focus_chart():
    time_slots = ["6am", "8am", "10am", "12pm", "2pm", "4pm", "6pm", "8pm"]

    focus_values = [0, 45, 90, 60, 75, 85, 40, 20]
    distraction_values = [0, 15, 30, 45, 25, 20, 50, 60]

    chart_data = []
    for i in range(len(time_slots)):
        chart_data.append({
            "time": time_slots[i],
            "focus": focus_values[i],
            "distraction": distraction_values[i],
        })

    return chart_data

@app.get("/weekly-overview")
async def get_weekly_overview():
    """Return weekly focus data in exact format"""
    return {
        "data": [
            { "day": "Mon", "focus": 4.2, "target": 5 },
            { "day": "Tue", "focus": 5.5, "target": 5 },
            { "day": "Wed", "focus": 3.8, "target": 5 },
            { "day": "Thu", "focus": 6.2, "target": 5 },
            { "day": "Fri", "focus": 4.8, "target": 5 },
            { "day": "Sat", "focus": 2.1, "target": 3 },
            { "day": "Sun", "focus": 1.5, "target": 2 }
        ],
        "weeklyTotal": 28.1,
        "weeklyGoal": 27,
        "performance": "Above Target",
        "performancePercentage": "+4%"
    }

@app.get("/app-usage")
async def get_app_usage():
    """Return app usage data"""
    return [
        {"name": "Visual Studio", "icon": "💻", "time": 180, "category": "productive"},
        {"name": "Notion", "icon": "📝", "time": 95, "category": "productive"},
        {"name": "Instagram", "icon": "📸", "time": 45, "category": "distracting", "limit": 30},
        {"name": "Slack", "icon": "💬", "time": 60, "category": "neutral"},
        {"name": "YouTube", "icon": "▶️", "time": 35, "category": "distracting", "limit": 60},
        {"name": "Twitter/X", "icon": "🐦", "time": 28, "category": "distracting", "limit": 20},
        {"name": "Chrome", "icon": "🌐", "time": 120, "category": "neutral"},
        {"name": "Figma", "icon": "🎨", "time": 75, "category": "productive"}
    ]

# @app.get("/insights")
# async def get_insights():
#     return [
#         {
#             "id": "1",
#             "type": "achievement",
#             "title": "New Focus Record! 🎉",
#             "description": "You had 4.5 hours of uninterrupted focus today. That's 30% more than your weekly average!",
#             "action": "Schedule Focus Block",
#             "icon": "TrendingUp"
#         },
#         {
#             "id": "2",
#             "type": "tip",
#             "title": "Optimize Your Peak Hours",
#             "description": "You're most productive between 9-11 AM. Schedule deep work during this window for maximum impact.",
#             "action": "Schedule Focus Block",
#             "icon": "Clock"
#         },
#         {
#             "id": "3",
#             "type": "warning",
#             "title": "Instagram Usage Spike",
#             "description": "You spent 45 minutes on Instagram, exceeding your 30-minute limit. Consider enabling Focus Mode during work hours.",
#             "action": "Set App Limit",
#             "icon": "Coffee"
#         }
#     ]


@app.get("/insights")
async def get_insights():
    """Generate AI-powered insights based on user's actual usage patterns"""
    try:
        # Get analyzed usage patterns
        patterns = analyze_usage_patterns()
        
        if not patterns:
            # Return default insights if no data
            return [
                {
                    "id": "1",
                    "type": "tip",
                    "title": "Start Tracking Your Focus 🎯",
                    "description": "You haven't tracked any usage yet. Start by using websites to see personalized insights.",
                    "action": "Browse Productive Sites",
                    "icon": "Target"
                },
                {
                    "id": "2",
                    "type": "tip",
                    "title": "Set Up Your Environment",
                    "description": "Configure website blocking and focus modes to create a productive workspace.",
                    "action": "Configure Settings",
                    "icon": "Settings"
                },
                {
                    "id": "3",
                    "type": "tip",
                    "title": "Try the Pomodoro Technique",
                    "description": "Start with 25-minute focused sessions followed by 5-minute breaks for optimal productivity.",
                    "action": "Start Focus Timer",
                    "icon": "Clock"
                }
            ]
        
        # Prepare prompt for Gemini AI
        focus_prompt = f"""
Analyze this user's focus and productivity data to generate 3 personalized insights:

USER DATA:
- Total screen time: {patterns['total_time_formatted']}
- Focus score: {patterns['focus_score']}/100
- Productive time: {format_time(patterns['productive_time_ms'])}
- Distracting time: {format_time(patterns['distracting_time_ms'])}
- Peak focus hours: {patterns['peak_hours']}
- Websites visited: {patterns['total_sites_visited']}
- Top productive sites: {list(dict(sorted(patterns['site_times'].items(), key=lambda x: x[1], reverse=True)[:3]).keys()) if patterns['site_times'] else 'None'}

GENERATE 3 INSIGHTS:
1. An ACHIEVEMENT (if any positive patterns found)
2. A PERSONALIZED TIP (based on their patterns)
3. A WARNING (if concerning patterns found)

Format each insight as JSON with these fields:
- id: "1", "2", "3"
- type: "achievement", "tip", or "warning"
- title: Short catchy title with 1 emoji
- description: 1-2 sentence personalized insight based on their data
- action: Actionable button text
- icon: One of: "Target", "Clock", "TrendingUp", "Coffee", "AlertTriangle", "Zap", "Award"

Be specific to their data. If data is limited, provide general productivity tips.
"""
        
        # Generate insights with Gemini
        insights_response = await generate_gemini_response(focus_prompt, max_tokens=800)
        
        # Parse the response
        insights = parse_insights_response(insights_response, patterns)
        
        return insights
        
    except Exception as e:
        print(f"Error generating insights: {str(e)}")
        # Fallback to static insights
        return get_fallback_insights()

def parse_insights_response(response_text: str, patterns: dict) -> list:
    """Parse Gemini response into structured insights"""
    try:
        # Try to extract JSON from the response
        import re
        json_match = re.search(r'\[.*\]', response_text, re.DOTALL)
        
        if json_match:
            try:
                insights = json.loads(json_match.group(0))
                # Validate and add IDs if needed
                for i, insight in enumerate(insights):
                    insight['id'] = str(i + 1)
                    # Ensure required fields exist
                    insight.setdefault('type', 'tip')
                    insight.setdefault('icon', 'Target')
                return insights
            except json.JSONDecodeError:
                pass
        
        # If JSON parsing fails, create structured insights from text
        lines = [line.strip() for line in response_text.split('\n') if line.strip()]
        
        insights = []
        current_insight = {}
        
        for line in lines:
            if line.startswith("id:"):
                if current_insight:
                    insights.append(current_insight)
                current_insight = {"id": line.replace("id:", "").strip()}
            elif line.startswith("type:"):
                current_insight["type"] = line.replace("type:", "").strip()
            elif line.startswith("title:"):
                current_insight["title"] = line.replace("title:", "").strip()
            elif line.startswith("description:"):
                current_insight["description"] = line.replace("description:", "").strip()
            elif line.startswith("action:"):
                current_insight["action"] = line.replace("action:", "").strip()
            elif line.startswith("icon:"):
                current_insight["icon"] = line.replace("icon:", "").strip()
        
        if current_insight:
            insights.append(current_insight)
        
        # Ensure we have 3 insights
        if len(insights) < 3:
            insights.extend(get_fallback_insights()[len(insights):3])
        
        # Add generated insights to context
        for i, insight in enumerate(insights):
            insight['id'] = str(i + 1)
            # Personalize further based on actual data
            if patterns:
                if insight['type'] == 'achievement':
                    if patterns['focus_score'] > 80:
                        insight['description'] = f"Great work! Your focus score of {patterns['focus_score']}/100 is excellent. You're staying productive! 🎯"
                    elif patterns['productive_time_ms'] > 0:
                        productive_hours = patterns['productive_time_ms'] / 3600000
                        insight['description'] = f"You had {productive_hours:.1f} hours of productive time today. Keep up the good work! 💪"
                
                elif insight['type'] == 'warning':
                    if patterns.get('distracting_time_ms', 0) > 1800000:  # 30 minutes
                        distracting_hours = patterns['distracting_time_ms'] / 3600000
                        insight['description'] = f"You spent {distracting_hours:.1f} hours on distracting sites. Consider using Focus Mode during work hours. 📵"
        
        return insights[:3]  # Return max 3 insights
        
    except Exception as e:
        print(f"Error parsing insights: {str(e)}")
        return get_fallback_insights()

def get_fallback_insights() -> list:
    """Return fallback insights when AI generation fails"""
    return [
        {
            "id": "1",
            "type": "achievement",
            "title": "Focus Streak! ⚡",
            "description": "You've maintained consistent focus patterns this week. Keep building momentum!",
            "action": "Schedule Next Session",
            "icon": "TrendingUp"
        },
        {
            "id": "2",
            "type": "tip",
            "title": "Optimize Your Environment 🌟",
            "description": "Set specific work hours and remove notifications for deeper concentration.",
            "action": "Configure Focus Mode",
            "icon": "Settings"
        },
        {
            "id": "3",
            "type": "warning",
            "title": "Balance Your Time ⚖️",
            "description": "Remember to take breaks every 60-90 minutes to maintain peak productivity.",
            "action": "Set Break Reminders",
            "icon": "Coffee"
        }
    ]

# Add this helper function to your imports if needed

# ==================== QUICK ACTIONS ENDPOINTS ====================

@app.get("/quick-actions/state")
async def get_actions_state():
    """Get current state of all quick actions"""
    settings = user_settings["default_user"]
    return {
        "actions": [
            {"id": "focus-mode", "active": settings.focus_mode},
            {"id": "dnd", "active": settings.do_not_disturb},
            {"id": "app-limits", "active": settings.app_limits},
            {"id": "break-reminder", "active": settings.break_alerts}
        ],
        "timestamp": "2024-01-15T10:30:00Z"
    }

@app.post("/quick-actions/toggle")
async def toggle_action(action_state: ActionState):
    """Toggle a specific action"""
    settings = user_settings["default_user"]
    
    if action_state.action_id == "focus-mode":
        settings.focus_mode = action_state.is_active
        if action_state.is_active:
            settings.app_limits = True
    elif action_state.action_id == "dnd":
        settings.do_not_disturb = action_state.is_active
    elif action_state.action_id == "app-limits":
        settings.app_limits = action_state.is_active
    elif action_state.action_id == "break-reminder":
        settings.break_alerts = action_state.is_active
    
    user_settings["default_user"] = settings
    
    return {
        "action_id": action_state.action_id,
        "is_active": action_state.is_active,
        "message": get_action_message(action_state.action_id, action_state.is_active),
        "updated_at": "2024-01-15T10:30:00Z"
    }

# ==================== AI CHATBOT ENDPOINTS ====================

@app.post("/api/chat", response_model=ChatResponse)
async def chat_with_assistant(message: ChatMessage):
    """Main chat endpoint with Gemini AI integration"""
    try:
        patterns = analyze_usage_patterns()
        
        # Prepare context
        if patterns:
            user_context = {
                "focus_score": patterns['focus_score'],
                "screen_time": patterns['total_time_formatted'],
                "productive_time": format_time(patterns['productive_time_ms']),
                "distracting_time": format_time(patterns['distracting_time_ms']),
                "peak_hours": patterns['peak_hours']
            }
            context_str = json.dumps(user_context, indent=2)
        else:
            context_str = "No usage data available yet."
        
        # Get conversation history
        conversation_history = chat_history.get(message.user_id, [])
        
        # Prepare the prompt
        full_prompt = f"""
{FOCUS_ASSISTANT_SYSTEM_PROMPT}

User Context:
{context_str}

Recent Conversation History:
{format_conversation_history(conversation_history[-3:]) if conversation_history else "First interaction"}

User Message: "{message.message}"

Please provide a helpful, actionable response focusing on productivity and focus improvement.
"""
        
        # Generate response
        response = await generate_gemini_response(full_prompt, max_tokens=1024)
        
        # Determine response type
        response_type = "general"
        msg_lower = message.message.lower()
        if any(word in msg_lower for word in ["how", "tip", "advice", "method", "technique"]):
            response_type = "tip"
        elif any(word in msg_lower for word in ["score", "data", "analytics", "stats", "metric"]):
            response_type = "insight"
        elif any(word in msg_lower for word in ["remind", "remember", "don't forget", "alert"]):
            response_type = "reminder"
        
        # Generate suggestions
        suggestions = []
        if "focus" in msg_lower:
            suggestions = ["Start focus timer", "Try Pomodoro", "Block distractions"]
        elif "time" in msg_lower:
            suggestions = ["Time audit", "Schedule tasks", "Set time limits"]
        else:
            suggestions = ["Explore dashboard", "Try focus timer", "Check insights"]
        
        # Store conversation in history
        conversation_entry = {
            "timestamp": datetime.now().isoformat(),
            "user_message": message.message,
            "assistant_response": response,
            "response_type": response_type
        }
        
        if message.user_id not in chat_history:
            chat_history[message.user_id] = []
        
        chat_history[message.user_id].append(conversation_entry)
        if len(chat_history[message.user_id]) > 50:
            chat_history[message.user_id] = chat_history[message.user_id][-50:]
        
        return ChatResponse(
            response=response,
            type=response_type,
            suggestions=suggestions[:3],
            confidence=0.9,
            follow_up_questions=[]
        )
        
    except Exception as e:
        print(f"Error in chat endpoint: {str(e)}")
        # Fallback to rule-based responses
        return generate_fallback_response(message.message)

def generate_fallback_response(user_message: str) -> ChatResponse:
    """Fallback response when Gemini fails"""
    user_msg_lower = user_message.lower()
    
    fallback_responses = {
        "focus": "Try the Pomodoro technique: 25 minutes of focused work, 5-minute break. Repeat! 🍅",
        "distract": "Enable website blocking for distracting sites during work hours. 📵",
        "time": "Track your time to identify productivity patterns. Use time blocking for important tasks. ⏰",
        "break": "Follow the 20-20-20 rule: Every 20 minutes, look at something 20 feet away for 20 seconds. 👀",
        "score": "Your focus score improves with consistent work sessions and fewer distractions. 📈",
        "hello": "Hello! I'm your Focus Assistant. How can I help you be more productive today? 🤖",
        "help": "I can help with: Focus techniques, time management, distraction control, and productivity tips! 💡"
    }
    
    for keyword, response in fallback_responses.items():
        if keyword in user_msg_lower:
            return ChatResponse(
                response=response,
                type="tip",
                suggestions=[f"Try {keyword} improvement"],
                confidence=0.7
            )
    
    return ChatResponse(
        response="I'm here to help with productivity and focus! Ask me about time management, focus techniques, or understanding your dashboard. 🎯",
        type="general",
        suggestions=["Start a focus session", "Check your analytics", "Set a productivity goal"],
        confidence=0.6
    )

def format_conversation_history(history: list) -> str:
    """Format conversation history for prompt"""
    if not history:
        return ""
    
    formatted = []
    for msg in history:
        formatted.append(f"User: {msg['user_message']}")
        formatted.append(f"Assistant: {msg['assistant_response'][:150]}...")
    return "\n".join(formatted)

@app.get("/api/chat/history/{user_id}", response_model=ChatHistoryResponse)
async def get_chat_history_endpoint(user_id: str, limit: int = 10):
    """Get user's chat history"""
    try:
        user_messages = chat_history.get(user_id, [])
        
        formatted_messages = [
            {
                "id": idx,
                "timestamp": msg["timestamp"],
                "user_message": msg["user_message"],
                "assistant_response": msg["assistant_response"],
                "type": msg.get("response_type", "general")
            }
            for idx, msg in enumerate(user_messages[-limit:])
        ]
        
        return ChatHistoryResponse(
            messages=formatted_messages,
            total=len(user_messages)
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching chat history: {str(e)}")

@app.post("/api/chat/daily-tip")
async def get_daily_tip():
    """Get a daily productivity tip"""
    try:
        daily_prompt = f"""
Generate a daily productivity tip for today ({datetime.now().strftime('%A, %B %d')}).

Requirements:
1. One specific, actionable tip
2. Explain why it works
3. How to implement it today
4. Include an encouraging message
5. Keep it under 150 words

Format in markdown.
"""
        
        tip = await generate_gemini_response(daily_prompt)
        
        return {
            "tip": tip,
            "date": datetime.now().isoformat(),
            "type": "daily_tip",
            "category": "productivity"
        }
    except Exception as e:
        import random
        fallback_tips = [
            "Try the 'Two-Minute Rule': If a task takes less than two minutes, do it immediately. This prevents small tasks from piling up.",
            "Practice 'Theme Days': Dedicate different days to different types of work (e.g., Monday for planning, Tuesday for deep work).",
            "Use 'Time Boxing': Assign fixed time periods for tasks instead of working until completion. This creates urgency and focus.",
            "Implement 'Email Batching': Check and respond to emails only at specific times of day, not constantly throughout.",
            "Try 'The 5-Second Rule': Count down 5-4-3-2-1 and immediately start a task you're procrastinating on."
        ]
        return {
            "tip": random.choice(fallback_tips),
            "date": datetime.now().isoformat(),
            "type": "daily_tip",
            "category": "productivity"
        }

@app.get("/api/chat/health")
async def chat_health_check():
    """Check if Gemini AI is working"""
    try:
        if not model:
            return {
                "status": "error",
                "message": "Gemini model not initialized",
                "chatbot_status": "fallback_mode"
            }
        
        # Test with a simple prompt
        test_prompt = "Respond with 'OK' if you're working."
        response = model.generate_content(test_prompt, 
                                         generation_config=genai.types.GenerationConfig(max_output_tokens=10))
        
        return {
            "status": "healthy",
            "model": model.model_name,
            "test_response": response.text if response and response.text else "No response",
            "timestamp": datetime.now().isoformat()
        }
        
    except Exception as e:
        return {
            "status": "error",
            "message": str(e),
            "chatbot_status": "fallback_mode"
        }


# ===== WINDOWS APP USAGE ENDPOINTS =====

# Add this near your other data storage (at the top of main.py, after other data lists)
windows_usage_data = []

@app.post("/api/windows_usage")
async def record_windows_usage(record: dict):
    """Record Windows application usage from tracker.py"""
    try:
        # Add received timestamp
        record['received_at'] = datetime.now().isoformat()
        
        # Store in memory
        windows_usage_data.append(record)
        
        # Keep only last 5000 records
        if len(windows_usage_data) > 5000:
            windows_usage_data.pop(0)
        
        # Print to console for debugging
        app_name = record.get('app_name', 'unknown')
        duration = record.get('duration_seconds', 0)
        print(f"📱 [WINDOWS] {app_name}: {duration:.1f}s")
        
        return {
            "status": "success",
            "message": "Windows usage recorded",
            "record": record
        }
    except Exception as e:
        print(f"❌ Windows usage error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/windows_usage")
async def get_windows_usage(limit: int = 100):
    """Get Windows usage records"""
    # Return most recent records
    recent_data = windows_usage_data[-limit:] if limit > 0 else windows_usage_data
    
    return {
        "status": "success",
        "count": len(windows_usage_data),
        "data": recent_data
    }

@app.get("/api/windows_usage/summary")
async def get_windows_summary():
    """Get summarized Windows app usage"""
    summary = {}
    
    for record in windows_usage_data:
        app_name = record.get('app_name', 'unknown')
        duration = record.get('duration_seconds', 0)
        
        if app_name not in summary:
            summary[app_name] = {
                "total_time_seconds": 0,
                "sessions": 0,
                "last_used": record.get('timestamp')
            }
        
        summary[app_name]["total_time_seconds"] += duration
        summary[app_name]["sessions"] += 1
    
    # Convert to readable formats
    for app in summary.values():
        app["total_time_minutes"] = round(app["total_time_seconds"] / 60, 1)
        app["total_time_hours"] = round(app["total_time_seconds"] / 3600, 2)
    
    return {
        "status": "success",
        "summary": summary,
        "total_apps": len(summary)
    }

@app.delete("/api/windows_usage")
async def clear_windows_usage():
    """Clear all Windows usage data"""
    global windows_usage_data
    count = len(windows_usage_data)
    windows_usage_data = []
    
    return {
        "status": "success",
        "message": f"Cleared {count} Windows usage records"
    }



# ==================== ROOT ENDPOINT ====================

@app.get("/")
async def root():
    return {
        "message": "Time Tracking API",
        "status": "running",
        "gemini_status": "active" if model else "fallback_mode",
        "endpoints": {
            "POST /api/usage": "Record single usage",
            "POST /api/usage/batch": "Record batch usage",
            "GET /api/usage": "Get all records",
            "GET /api/usage/summary": "Get summary by site",
            "DELETE /api/usage": "Clear all data",
            "GET /focus-score": "Get focus score",
            "POST /api/chat": "Chat with AI assistant",
            "GET /api/chat/health": "Check chatbot status"
        }
    }