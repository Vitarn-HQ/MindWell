import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, BookOpen, Smile, TrendingUp, Calendar, MessageSquare, Sparkles, Brain } from 'lucide-react'

function App() {
  const [entries, setEntries] = useState([
    { id: 1, date: '2024-01-15', mood: 'happy', content: 'Had a great day at work, finished the project early!', emotion: 'joy' },
    { id: 2, date: '2024-01-14', mood: 'calm', content: 'Spent time reading and meditating.', emotion: 'peace' },
    { id: 3, date: '2024-01-13', mood: 'anxious', content: 'Feeling stressed about upcoming deadline.', emotion: 'anxiety' },
  ])
  const [newEntry, setNewEntry] = useState('')
  const [selectedMood, setSelectedMood] = useState('neutral')
  const [emotionAnalysis, setEmotionAnalysis] = useState(null)

  const moods = [
    { value: 'happy', label: 'Happy', color: 'from-yellow-400 to-orange-400', icon: Smile },
    { value: 'calm', label: 'Calm', color: 'from-green-400 to-teal-400', icon: Heart },
    { value: 'anxious', label: 'Anxious', color: 'from-red-400 to-pink-400', icon: TrendingUp },
    { value: 'neutral', label: 'Neutral', color: 'from-gray-400 to-slate-400', icon: Sparkles },
  ]

  const handleAnalyze = () => {
    if (newEntry.trim()) {
      const emotions = ['joy', 'gratitude', 'hope', 'anxiety', 'stress', 'peace']
      setEmotionAnalysis({
        primary: emotions[Math.floor(Math.random() * emotions.length)],
        confidence: Math.floor(Math.random() * 20) + 80,
        suggestions: [
          'Try mindfulness meditation',
          'Consider talking to a friend',
          'Take a short walk outside',
          'Practice deep breathing'
        ].slice(0, Math.floor(Math.random() * 3) + 1)
      })
    }
  }

  const handleSave = () => {
    if (newEntry.trim()) {
      const entry = {
        id: Date.now(),
        date: new Date().toISOString().split('T')[0],
        mood: selectedMood,
        content: newEntry,
        emotion: emotionAnalysis?.primary || 'neutral'
      }
      setEntries(prev => [entry, ...prev])
      setNewEntry('')
      setSelectedMood('neutral')
      setEmotionAnalysis(null)
    }
  }

  const getMoodColor = (mood) => {
    const moodObj = moods.find(m => m.value === mood)
    return moodObj ? moodObj.color : 'from-gray-400 to-slate-400'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-pink-900/20 to-slate-900 p-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto"
      >
        <header className="text-center mb-12">
          <motion.h1
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="text-5xl font-bold bg-gradient-to-r from-pink-400 via-rose-400 to-red-400 bg-clip-text text-transparent mb-4"
          >
            MindWell
          </motion.h1>
          <p className="text-gray-400 text-lg">Emotion-Responsive Journaling and Therapy Assistant</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="lg:col-span-1 space-y-6"
          >
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <Brain className="w-5 h-5 text-pink-400" />
                New Entry
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">How are you feeling?</label>
                  <div className="grid grid-cols-2 gap-2">
                    {moods.map((mood) => {
                      const Icon = mood.icon
                      return (
                        <button
                          key={mood.value}
                          onClick={() => setSelectedMood(mood.value)}
                          className={`p-3 rounded-xl border transition-all ${
                            selectedMood === mood.value
                              ? 'bg-gradient-to-r border-pink-400'
                              : 'bg-white/5 border-white/10 hover:bg-white/10'
                          }`}
                        >
                          <Icon className="w-5 h-5 mx-auto mb-1" />
                          <span className="text-xs">{mood.label}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Write your thoughts</label>
                  <textarea
                    value={newEntry}
                    onChange={(e) => setNewEntry(e.target.value)}
                    placeholder="How was your day? What's on your mind?"
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:border-pink-400 transition-all resize-none h-32"
                  />
                </div>

                <div className="flex gap-2">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleAnalyze}
                    className="flex-1 py-3 bg-white/10 rounded-xl font-semibold hover:bg-white/20 transition-all"
                  >
                    Analyze
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleSave}
                    className="flex-1 py-3 bg-gradient-to-r from-pink-500 to-rose-500 rounded-xl font-semibold hover:from-pink-600 hover:to-rose-600 transition-all"
                  >
                    Save
                  </motion.button>
                </div>
              </div>
            </div>

            {emotionAnalysis && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl"
              >
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-pink-400" />
                  AI Analysis
                </h2>
                
                <div className="space-y-3">
                  <div className="p-3 bg-pink-500/10 rounded-xl border border-pink-500/20">
                    <div className="text-sm text-gray-400 mb-1">Detected Emotion</div>
                    <div className="font-semibold capitalize">{emotionAnalysis.primary}</div>
                  </div>
                  
                  <div className="p-3 bg-rose-500/10 rounded-xl border border-rose-500/20">
                    <div className="text-sm text-gray-400 mb-1">Confidence</div>
                    <div className="font-semibold">{emotionAnalysis.confidence}%</div>
                  </div>

                  <div>
                    <div className="text-sm text-gray-400 mb-2">Suggestions</div>
                    <div className="space-y-2">
                      {emotionAnalysis.suggestions.map((suggestion, i) => (
                        <div key={i} className="p-2 bg-white/5 rounded-lg text-sm">
                          {suggestion}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>

          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="lg:col-span-2"
          >
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-pink-400" />
                Journal Entries
              </h2>

              <div className="space-y-4">
                <AnimatePresence>
                  {entries.map((entry) => (
                    <motion.div
                      key={entry.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="p-4 bg-white/5 rounded-xl border border-white/10"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-400">{entry.date}</span>
                        </div>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${getMoodColor(entry.mood)}`}>
                          {entry.mood}
                        </span>
                      </div>
                      <p className="text-gray-300 mb-2">{entry.content}</p>
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <Heart className="w-3 h-3" />
                        <span className="capitalize">{entry.emotion}</span>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4"
        >
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-pink-400">{entries.length}</div>
            <div className="text-gray-400 text-sm">Total Entries</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-rose-400">AI</div>
            <div className="text-gray-400 text-sm">Emotion Analysis</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-red-400">24/7</div>
            <div className="text-gray-400 text-sm">Therapy Support</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-fuchsia-400">Private</div>
            <div className="text-gray-400 text-sm">Encrypted Storage</div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default App
