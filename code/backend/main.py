from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import random
from datetime import datetime

app = FastAPI(title="MindWell API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class JournalEntry(BaseModel):
    id: int
    date: str
    mood: str
    content: str
    emotion: str
    created_at: str

class EmotionAnalysis(BaseModel):
    primary_emotion: str
    confidence: float
    secondary_emotions: List[str]
    suggestions: List[str]
    risk_level: str

class TherapySuggestion(BaseModel):
    type: str
    title: str
    description: str
    duration: str

@app.get("/")
async def root():
    return {"message": "MindWell API - Emotion-Responsive Journaling", "version": "1.0.0"}

@app.get("/health")
async def health():
    return {"status": "healthy"}

@app.get("/api/entries", response_model=List[JournalEntry])
async def get_entries():
    entries = [
        {"id": 1, "date": "2024-01-15", "mood": "happy", "content": "Had a great day at work", "emotion": "joy", "created_at": "2024-01-15T10:00:00"},
        {"id": 2, "date": "2024-01-14", "mood": "calm", "content": "Spent time meditating", "emotion": "peace", "created_at": "2024-01-14T14:30:00"},
        {"id": 3, "date": "2024-01-13", "mood": "anxious", "content": "Feeling stressed", "emotion": "anxiety", "created_at": "2024-01-13T09:15:00"},
    ]
    return entries

@app.post("/api/entries", response_model=JournalEntry)
async def create_entry(entry: dict):
    return JournalEntry(
        id=random.randint(1000, 9999),
        date=datetime.now().strftime("%Y-%m-%d"),
        mood=entry.get("mood", "neutral"),
        content=entry.get("content", ""),
        emotion="neutral",
        created_at=datetime.now().isoformat()
    )

@app.post("/api/analyze-emotion", response_model=EmotionAnalysis)
async def analyze_emotion(text: str):
    emotions = ["joy", "gratitude", "hope", "anxiety", "stress", "peace", "sadness", "anger"]
    
    return EmotionAnalysis(
        primary_emotion=random.choice(emotions),
        confidence=random.uniform(0.75, 0.95),
        secondary_emotions=random.sample(emotions, 2),
        suggestions=[
            "Try mindfulness meditation",
            "Consider talking to a friend",
            "Take a short walk outside",
            "Practice deep breathing exercises"
        ][:random.randint(1, 3)],
        risk_level=random.choice(["low", "medium", "high"])
    )

@app.get("/api/therapy-suggestions", response_model=List[TherapySuggestion])
async def get_therapy_suggestions():
    suggestions = [
        {
            "type": "meditation",
            "title": "5-Minute Breathing Exercise",
            "description": "Focus on your breath for 5 minutes to reduce stress",
            "duration": "5 min"
        },
        {
            "type": "journaling",
            "title": "Gratitude Journaling",
            "description": "Write down three things you're grateful for today",
            "duration": "10 min"
        },
        {
            "type": "exercise",
            "title": "Quick Walk",
            "description": "Take a 10-minute walk to boost your mood",
            "duration": "10 min"
        },
    ]
    return suggestions

@app.get("/api/mood-trends")
async def get_mood_trends():
    return {
        "weekly_average": "calm",
        "trend": "improving",
        "most_common_mood": "calm",
        "entries_this_week": 7,
        "streak_days": random.randint(1, 14)
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
