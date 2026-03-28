# 🎭 Face Recognition Feature - Visual Architecture & Data Flow

## System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         MINDCARE APP                             │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │                    DASHBOARD                               │ │
│  │  ┌──────────────────────────────────────────────────────┐ │ │
│  │  │  TabNav Navigation                                  │ │ │
│  │  │  [Home] [😊 Face Emotion] [Chat] [Quiz]             │ │ │
│  │  └──────────────────────────────────────────────────────┘ │ │
│  └────────────────────────────────────────────────────────────┘ │
│                           ↓                                       │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │            FACE RECOGNITION COMPONENT                     │ │
│  │  ┌──────────────────────────────────────────────────────┐ │ │
│  │  │  Video Feed                                          │ │ │
│  │  │  ┌────────────────────────────────────────────────┐ │ │ │
│  │  │  │ [Webcam Stream]      Canvas Overlay           │ │ │ │
│  │  │  │                       Face Detection Box       │ │ │ │
│  │  │  │ 👤 (Your Face)      Landmarks                 │ │ │ │
│  │  │  │                       Emotion Label: Happy     │ │ │ │
│  │  │  │                       Confidence: 95%         │ │ │ │
│  │  │  └────────────────────────────────────────────────┘ │ │ │
│  │  └──────────────────────────────────────────────────────┘ │ │
│  │                                                            │ │
│  │  ┌──────────────────────────────────────────────────────┐ │ │
│  │  │  Controls                                            │ │ │
│  │  │  [🎥 Start Camera] [⏹️ Stop Camera]                  │ │ │
│  │  │  [💡 Analyze Emotion]                               │ │ │
│  │  └──────────────────────────────────────────────────────┘ │ │
│  │                                                            │ │
│  │  ┌──────────────────────────────────────────────────────┐ │ │
│  │  │  Emotion Breakdown Chart                             │ │ │
│  │  │  😄 Happy:    85% ███████████████████░              │ │ │
│  │  │  😞 Sad:      05% █░░░░░░░░░░░░░░░░░░              │ │ │
│  │  │  😤 Angry:    03% █░░░░░░░░░░░░░░░░░░              │ │ │
│  │  │  😰 Anxious:  02% █░░░░░░░░░░░░░░░░░░              │ │ │
│  │  │  😲 Surprised:02% █░░░░░░░░░░░░░░░░░░              │ │ │
│  │  │  😕 Fearful:  02% █░░░░░░░░░░░░░░░░░░              │ │ │
│  │  │  🤢 Disgusted:01% ░░░░░░░░░░░░░░░░░░░              │ │ │
│  │  │  😐 Neutral:  00% ░░░░░░░░░░░░░░░░░░░              │ │ │
│  │  └──────────────────────────────────────────────────────┘ │ │
│  │                                                            │ │
│  │  ┌──────────────────────────────────────────────────────┐ │ │
│  │  │  Emotion History                                     │ │ │
│  │  │  😄 Happy       14:32:10                             │ │ │
│  │  │  😄 Happy       14:22:45                             │ │ │
│  │  │  😌 Calm        14:10:20                             │ │ │
│  │  │  😰 Anxious     13:55:30                             │ │ │
│  │  │  😞 Sad         13:40:15                             │ │ │
│  │  └──────────────────────────────────────────────────────┘ │ │
│  └────────────────────────────────────────────────────────────┘ │
│                           ↓                                       │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │      SUGGESTIONS MODAL (After Click "Analyze Emotion")    │ │
│  │  ┌──────────────────────────────────────────────────────┐ │ │
│  │  │  😄 HAPPY                                    [✕]    │ │ │
│  │  ├──────────────────────────────────────────────────────┤ │ │
│  │  │  💡 How You Can Feel Better:                         │ │ │
│  │  │  • Share happiness with someone                      │ │ │
│  │  │  • Celebrate this moment                            │ │ │
│  │  │  • Capture this feeling                             │ │ │
│  │  │  • Use this energy for tasks                         │ │ │
│  │  │                                                      │ │ │
│  │  │  🧠 Recommended Activities:                          │ │ │
│  │  │  ┌────────────────────┐ ┌────────────────────┐      │ │ │
│  │  │  │ 📞 Share Joy       │ │ 💃 Dance           │      │ │ │
│  │  │  │ Call a friend      │ │ Move & groove      │      │ │ │
│  │  │  │ 10-15 mins         │ │ 5-10 mins          │      │ │ │
│  │  │  └────────────────────┘ └────────────────────┘      │ │ │
│  │  │  ┌────────────────────┐                             │ │ │
│  │  │  │ 🎨 Create          │                             │ │ │
│  │  │  │ Paint, draw, write │                             │ │ │
│  │  │  │ 15-30 mins         │                             │ │ │
│  │  │  └────────────────────┘                             │ │ │
│  │  │                                                      │ │ │
│  │  │  ┌────────────────────┐ ┌────────────────────┐      │ │ │
│  │  │  │ [Save Mood]        │ │ [Close]            │      │ │ │
│  │  │  └────────────────────┘ └────────────────────┘      │ │ │
│  │  └──────────────────────────────────────────────────────┘ │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
        ↓
┌─────────────────────────────────────────────────────────────────┐
│              BACKEND API & DATABASE                              │
├─────────────────────────────────────────────────────────────────┤
│  POST /api/recommendations/{emotion}                             │
│  └─→ Saves mood to database                                      │
│  └─→ Records timestamp                                           │
│  └─→ Tracks user wellbeing over time                             │
└─────────────────────────────────────────────────────────────────┘
```

---

## Data Flow Diagram

```
REAL-TIME DETECTION LOOP (Every 100ms)
┌──────────────────────────────────────────────────────────────┐
│                                                               │
│  1. Capture Frame from Webcam                               │
│     └─→ 640x480 pixel image                                 │
│                                                               │
│  2. Detect Face Using TensorFlow                            │
│     ├─→ TinyFaceDetector model                              │
│     ├─→ Returns: face position, size, orientation           │
│     └─→ If no face: return null, try next frame             │
│                                                               │
│  3. Extract Facial Expressions                              │
│     ├─→ FaceExpressionNet model                             │
│     ├─→ Analyzes 68 facial landmarks                        │
│     └─→ Returns 8 emotion probabilities                     │
│                                                               │
│  4. Calculate Emotion                                        │
│     ├─→ happy:    [0-1]                                      │
│     ├─→ sad:      [0-1]                                      │
│     ├─→ angry:    [0-1]                                      │
│     ├─→ anxious:  [0-1]                                      │
│     ├─→ surprised:[0-1]                                      │
│     ├─→ fearful:  [0-1]                                      │
│     ├─→ disgusted:[0-1]                                      │
│     └─→ neutral:  [0-1]                                      │
│                                                               │
│  5. Find Dominant Emotion                                    │
│     └─→ emotion = max(all emotions)                          │
│         e.g., happy: 0.85 → HAPPY (85% confidence)         │
│                                                               │
│  6. Draw Face Detection Box                                  │
│     ├─→ Draw rectangle on canvas                             │
│     ├─→ Draw facial landmarks                                │
│     └─→ Display emotion label                                │
│                                                               │
│  7. Update UI State                                          │
│     ├─→ detectedEmotion.emotion = "happy"                   │
│     ├─→ detectedEmotion.confidence = 0.85                   │
│     ├─→ detectedEmotion.allExpressions = {...}              │
│     └─→ Re-render component                                  │
│                                                               │
│  ↻ LOOP BACK TO STEP 1                                       │
│                                                               │
└──────────────────────────────────────────────────────────────┘
```

---

## Component Hierarchy

```
<App>
  ├── <Auth> (if not logged in)
  └── <Dashboard>
      ├── <TabNav>
      │   ├── Home Tab Button
      │   ├── Face Emotion Tab Button ← ACTIVE
      │   ├── Chat Tab Button
      │   └── Quiz Tab Button
      │
      ├── <HomeTab> (hidden)
      │   ├── <MoodOptions>
      │   ├── <MoodStats>
      │   ├── <Chatbot>
      │   └── <MoodDetails>
      │
      ├── <FaceRecognition> ← ACTIVE TAB
      │   ├── <VideoContainer>
      │   │   ├── <video> element (webcam stream)
      │   │   ├── <canvas> element (face overlay)
      │   │   └── <EmotionDisplay>
      │   │       ├── Label: "HAPPY"
      │   │       └── Confidence: "95%"
      │   │
      │   ├── <ControlSection>
      │   │   ├── Start Camera Button
      │   │   ├── Stop Camera Button
      │   │   ├── Analyze Emotion Button
      │   │   └── Instructions
      │   │
      │   ├── <EmotionBreakdownChart>
      │   │   ├── Bar for happy (85%)
      │   │   ├── Bar for sad (5%)
      │   │   ├── ... (8 total bars)
      │   │   └── Progress indicators
      │   │
      │   ├── <EmotionHistory>
      │   │   ├── History Entry 1
      │   │   ├── History Entry 2
      │   │   ├── ... (last 5 entries)
      │   │   └── Timestamps
      │   │
      │   └── <SuggestionsModal> (conditional)
      │       ├── Header with emoji
      │       ├── <SuggestionsList>
      │       │   ├── Suggestion 1
      │       │   ├── Suggestion 2
      │       │   ├── ... (4-5 suggestions)
      │       │   └── Encouragement message
      │       │
      │       ├── <ActivitiesList>
      │       │   ├── Activity Card 1
      │       │   │   ├── Icon
      │       │   │   ├── Title
      │       │   │   ├── Description
      │       │   │   └── Duration
      │       │   ├── Activity Card 2
      │       │   ├── ... (3-5 activities)
      │       │   └── Duration estimates
      │       │
      │       └── Buttons
      │           ├── Save Mood Button
      │           └── Close Button
      │
      ├── <ChatTab> (hidden)
      │   └── <Chat> component
      │
      └── <QuizTab> (hidden)
          └── <Quiz> component
```

---

## Data Structure Diagram

```
DETECTED EMOTION OBJECT
┌───────────────────────────────────────────────────┐
│ detectedEmotion = {                                │
│   emotion: "happy",           // String            │
│   confidence: 0.85,            // 0-1 (85%)        │
│   timestamp: Date,             // Moment detected   │
│   allExpressions: {                                │
│     happy: 0.85,                                   │
│     sad: 0.05,                                     │
│     angry: 0.03,                                   │
│     anxious: 0.02,                                 │
│     surprised: 0.02,                               │
│     fearful: 0.02,                                 │
│     disgusted: 0.01,                               │
│     neutral: 0.00                                  │
│   }                                                │
│ }                                                  │
└───────────────────────────────────────────────────┘

EMOTION SUGGESTIONS OBJECT
┌───────────────────────────────────────────────────┐
│ suggestions = {                                    │
│   emoji: "😄",                                    │
│   primaryColor: "from-yellow-400 to-yellow-500",  │
│   suggestions: [                                   │
│     "Share your happiness...",                     │
│     "Celebrate this moment...",                    │
│     "Capture this feeling...",                     │
│     "Use this energy..."                           │
│   ],                                               │
│   activities: [                                    │
│     {                                              │
│       title: "Share Joy",                          │
│       description: "Call a friend...",             │
│       duration: "10-15 mins",                      │
│       icon: "📞"                                   │
│     },                                             │
│     {                                              │
│       title: "Dance or Move",                      │
│       description: "Put on music...",              │
│       duration: "5-10 mins",                       │
│       icon: "💃"                                   │
│     },                                             │
│     {                                              │
│       title: "Create Something",                   │
│       description: "Paint, draw...",               │
│       duration: "15-30 mins",                      │
│       icon: "🎨"                                   │
│     }                                              │
│   ]                                                │
│ }                                                  │
└───────────────────────────────────────────────────┘

EMOTION HISTORY ARRAY
┌───────────────────────────────────────────────────┐
│ emotionHistory = [                                 │
│   {                                                │
│     emotion: "happy",                              │
│     confidence: 0.92,                              │
│     timestamp: "14:32:10",                         │
│     allExpressions: {...}                          │
│   },                                               │
│   {                                                │
│     emotion: "happy",                              │
│     confidence: 0.88,                              │
│     timestamp: "14:22:45",                         │
│     allExpressions: {...}                          │
│   },                                               │
│   {                                                │
│     emotion: "calm",                               │
│     confidence: 0.78,                              │
│     timestamp: "14:10:20",                         │
│     allExpressions: {...}                          │
│   },                                               │
│   // ... more entries (max 5 displayed)             │
│ ]                                                  │
└───────────────────────────────────────────────────┘
```

---

## User Interaction Flow

```
START
  ↓
┌─────────────────────────┐
│ User opens app          │
│ Navigates to Dashboard  │
└──────────┬──────────────┘
           ↓
┌─────────────────────────┐
│ Click "Face Emotion" tab│
└──────────┬──────────────┘
           ↓
┌─────────────────────────┐
│ FaceRecognition loads   │
│ Models loading... msg   │
└──────────┬──────────────┘
           ↓
┌─────────────────────────┐
│ Click "Start Camera"    │
└──────────┬──────────────┘
           ↓
┌─────────────────────────┐
│ Grant camera permission │
└──────────┬──────────────┘
           ↓
┌─────────────────────────┐
│ Models loaded ✓         │
│ Detection starts        │
│ Video feed shows        │
└──────────┬──────────────┘
           ↓
┌─────────────────────────┐
│ Face detected ✓         │
│ Real-time emotions      │
│ displayed with %        │
└──────────┬──────────────┘
           ↓
    ┌──────────────────┐
    │ User chooses:    │
    └──────────────────┘
    ↓           ↓           ↓
[Continue] [Analyze]  [Stop Camera]
    ↓           ↓           ↓
    │      ┌────┴────┐      │
    │      ↓         ↓      │
    │   [Modal]   [Save]    │
    │      ↓         ↓      │
    │   [View]  [Close]     │
    │      ↓         ↓      │
    └──────┴─────────┘
           ↓
       ┌────────────────┐
       │ Return to feed │
       │ or Stop Camera │
       └────────┬───────┘
                ↓
              END
```

---

## Machine Learning Pipeline

```
INPUT: Camera Frame (640x480 pixels)
  ↓
┌─────────────────────────────────────────────────┐
│ TinyFaceDetector                                 │
│ (Fast face detection model)                      │
│                                                  │
│ Input: Raw image                                 │
│ Output: Face location(s) with bounding box       │
│ Speed: ~50ms per frame                           │
│ Accuracy: 99%+                                   │
└────────────┬────────────────────────────────────┘
             ↓
    ┌────────────────────┐
    │ Face found?        │
    └────────┬───────────┘
         Yes │ No
             │  └─→ Skip this frame, try next
             ↓
┌─────────────────────────────────────────────────┐
│ FaceExpressionNet                                │
│ (Emotion classification model)                   │
│                                                  │
│ Input: Face region from detector                │
│ Process: Analyze 68 facial landmarks             │
│ Output: 8 emotion probabilities                  │
│ Speed: ~30ms per face                            │
│ Accuracy: 85-95%                                 │
└────────────┬────────────────────────────────────┘
             ↓
    ┌──────────────────────────┐
    │ Emotion Probabilities:   │
    │ happy:    0.85           │
    │ sad:      0.05           │
    │ angry:    0.03           │
    │ anxious:  0.02           │
    │ ... (8 emotions)         │
    └────────────┬─────────────┘
                 ↓
┌─────────────────────────────────────────────────┐
│ Find Max Probability                             │
│ emotion = argmax(emotions)                       │
│ → "happy" with 85% confidence                    │
└────────────┬────────────────────────────────────┘
             ↓
OUTPUT: Emotion Label + Confidence Score
  ↓
┌─────────────────────────────────────────────────┐
│ Update UI                                        │
│ • Show emotion label (HAPPY)                     │
│ • Show confidence (95%)                          │
│ • Draw detection box                             │
│ • Update breakdown chart                         │
│ • Add to history                                 │
└─────────────────────────────────────────────────┘
```

---

## 8 Emotions at a Glance

```
😄 HAPPY                          😞 SAD
├─ Indicators:                    ├─ Indicators:
│  ├─ Smile                        │  ├─ Frown
│  ├─ Raised cheeks                │  ├─ Drooped face
│  └─ Eyes crinkling               │  └─ Inner eyebrows raised
├─ Activities:                     ├─ Activities:
│  ├─ Share Joy                    │  ├─ Meditation
│  ├─ Dance/Move                   │  ├─ Journaling
│  └─ Create                       │  └─ Warm Comfort
└─ Suggestion: Celebrate!         └─ Suggestion: You're not alone

😤 ANGRY                          😰 ANXIOUS
├─ Indicators:                    ├─ Indicators:
│  ├─ Tense jaw                    │  ├─ Raised eyebrows
│  ├─ Furrowed brow                │  ├─ Tense eyes
│  └─ Pressed lips                 │  └─ Tensed face
├─ Activities:                     ├─ Activities:
│  ├─ Exercise                      │  ├─ Breathing (4-7-8)
│  ├─ Boxing                        │  ├─ Grounding (5-4-3-2-1)
│  └─ Cold Water                   │  └─ Yoga
└─ Suggestion: Channel the energy  └─ Suggestion: Ground yourself

😲 SURPRISED                      😕 FEARFUL
├─ Indicators:                    ├─ Indicators:
│  ├─ Wide eyes                    │  ├─ Wide eyes
│  ├─ Raised eyebrows              │  ├─ Tensed lips
│  └─ Open mouth                   │  └─ Raised inner brows
├─ Activities:                     ├─ Activities:
│  ├─ Pause & process              │  ├─ Talk it out
│  ├─ Take a breath                │  ├─ Deep breathing
│  └─ Reflect                      │  └─ Find safety
└─ Suggestion: React & process     └─ Suggestion: Reach out

🤢 DISGUSTED                      😐 NEUTRAL
├─ Indicators:                    ├─ Indicators:
│  ├─ Raised upper lip             │  ├─ Relaxed face
│  ├─ Nose wrinkle                 │  ├─ No strong emotion
│  └─ Turned away look             │  └─ Minimal expression
├─ Activities:                     ├─ Activities:
│  ├─ Accept feelings              │  ├─ Self-reflect
│  ├─ Move on                      │  ├─ Hydrate
│  └─ Refresh                      │  └─ Stretch
└─ Suggestion: Let it go            └─ Suggestion: Check in with you
```

---

This visual guide helps understand the complete system architecture and data flow of the face recognition feature!
