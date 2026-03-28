# 🎭 Face Recognition & Emotion Detection Integration

## Overview

This face recognition system analyzes facial expressions in real-time to detect emotions and provide personalized suggestions and activities for mental wellbeing.

### Features

✅ **Real-time Facial Expression Detection** - Analyzes 8 different emotions  
✅ **Emotion Classification** - Happy, Sad, Angry, Anxious, Surprised, Fearful, Disgusted, Neutral  
✅ **Personalized Suggestions** - Context-aware recommendations for each emotion  
✅ **Activity Recommendations** - Curated activities to help improve mood  
✅ **Emotion History Tracking** - View past emotion detections  
✅ **Confidence Metrics** - See confidence levels for detected emotions  

---

## Setup Instructions

### 1. Install Dependencies

The required packages have been added to `package.json`. Install them by running:

```bash
npm install
```

**Key Packages:**
- `face-api.js` - Advanced face detection and expression recognition
- `@tensorflow/tfjs` - TensorFlow.js machine learning framework
- `framer-motion` - Smooth animations
- `react-hot-toast` - Toast notifications

### 2. Start the Application

```bash
# In the client directory
npm run dev
```

The development server will start, typically at `http://localhost:5173`

---

## How to Use Face Recognition

### Step 1: Navigate to Face Emotion Tab
- Open the Dashboard
- Click on the "😊 Face Emotion" tab in the navigation

### Step 2: Start Camera
- Click the **"Start Camera"** button
- Grant camera permissions when prompted by your browser
- Wait for the face detection models to load (indicated by status messages)
- Position your face clearly in front of the camera

### Step 3: Wait for Detection
- The system automatically detects your face and analyzes emotional expressions
- You'll see real-time:
  - Detected emotion label
  - Confidence score (percentage)
  - Face detection visualization
  - Emotion breakdown chart showing all 8 emotion probabilities

### Step 4: Analyze Emotion
- Once confident in the detection, click **"Analyze Emotion"**
- A detailed suggestions modal will appear

### Step 5: View Suggestions
The modal displays:
- **Emotion Status** - Your current detected emotion with emoji
- **How to Feel Better** - Personalized suggestions
- **Recommended Activities** - 3-5 curated activities with:
  - Activity name and description
  - Estimated duration
  - Relevant emoji icon

### Step 6: Save Mood
- Click **"Save Mood"** to record this emotion check-in
- The mood will be added to your history and server records
- Click **"Close"** to return to the camera view

### Step 7: Stop Camera
- Click **"Stop Camera"** to end the session
- Your emotion history remains visible

---

## Emotion Categories & Suggestions

### 😄 Happy
**Suggestions:** Share joy, celebrate, capture moment, tackle tasks  
**Activities:** Share Joy, Dance/Move, Create Something

### 😞 Sad
**Suggestions:** Allow yourself to feel, reach out, do something comforting  
**Activities:** Meditation, Warm Comfort, Journaling, Watch Content

### 😤 Angry
**Suggestions:** Breathe deeply, channel energy, get distance  
**Activities:** Physical Exercise, Boxing, Cold Water, Scream Therapy

### 😰 Anxious
**Suggestions:** Ground yourself, practice breathing, break tasks down  
**Activities:** 4-7-8 Breathing, Grounding Technique, Yoga, Calm Music

### 😞 Depressed (Special Focus)
**Suggestions:** Reach out for help, take small steps, seek professional help  
**Activities:** Talk to Someone, Sunlight, Gentle Walk, Self-Compassion, Simple Tasks

### 😌 Calm/Peaceful
**Suggestions:** Maintain this state, reflect, share with others  
**Activities:** Meditation, Reading, Nature Time

### 😲 Stressed
**Suggestions:** Identify stressors, break problems down, take breaks  
**Activities:** Progressive Muscle Relaxation, Warm Bath, Break Time, Talk It Out

### 😐 Neutral
**Suggestions:** Self-check, think about how you're really feeling  
**Activities:** Self-Reflection, Hydrate, Stretch

---

## Technical Architecture

### Files Structure

```
client/
├── src/
│   ├── components/
│   │   ├── FaceRecognition.jsx         ← Main face recognition UI
│   │   ├── Dashboard.jsx               ← Updated with new tab
│   │   └── ...
│   ├── hooks/
│   │   └── useFaceDetection.jsx        ← Face detection logic hook
│   ├── services/
│   │   └── emotionSuggestions.js       ← Emotion suggestions data & logic
│   └── ...
└── ...
```

### Component Flow

```
Dashboard
  ├── TabNav (Navigation)
  │   └── Face Emotion Tab
  │       └── FaceRecognition Component
  │           ├── Video Stream
  │           ├── Face Detection Canvas
  │           ├── Emotion Display
  │           ├── Controls (Start/Stop/Analyze)
  │           └── Suggestions Modal
```

### useFaceDetection Hook

**Key Functions:**
- `startWebcam()` - Initializes camera stream
- `stopWebcam()` - Stops camera and cleans up
- `loadModels()` - Loads face-api models from CDN
- `startDetection()` - Begins real-time emotion analysis
- `stopDetection()` - Stops analysis interval
- `detectEmotion()` - Analyzes single frame for emotion

**Returns:**
- `videoRef` - Ref to video element
- `canvasRef` - Ref to overlay canvas
- `isLoading` - Model loading status
- `error` - Error messages
- `detectedEmotion` - Current detected emotion object
- `isDetecting` - Detection active status

### emotionSuggestions Service

**Exports:**
- `emotionSuggestions` - Object containing suggestions for each emotion
- `getEmotionSuggestion(emotion)` - Maps emotion names to suggestions

**Emotion Structure:**
```javascript
{
  emoji: '😄',
  primaryColor: 'from-yellow-400 to-yellow-500',
  suggestions: ['...'],
  activities: [
    {
      title: '...',
      description: '...',
      duration: '...',
      icon: '...'
    }
  ]
}
```

---

## Performance Considerations

### Model Loading
- Models are loaded from CDN on first use
- Cached by browser for subsequent sessions
- Takes 2-5 seconds on first load

### Real-time Detection
- Runs at ~10 FPS (100ms intervals) for smooth performance
- Optimized for modern browsers
- Uses TensorFlow.js with GPU acceleration when available

### Camera Permissions
- Required for webcam access
- User must explicitly grant permission
- Can be revoked in browser settings

---

## Browser Support

**Supported Browsers:**
- Chrome/Chromium 90+
- Firefox 88+
- Edge 90+
- Safari 14.1+

**Requirements:**
- HTTPS (or localhost for development)
- WebGL support
- Minimum 2GB RAM

---

## Privacy & Security

✅ **On-Device Processing** - All face detection happens locally in the browser  
✅ **No Face Storage** - Facial images are not saved or sent to servers  
✅ **Emotion Data Only** - Only emotion labels and confidence scores are saved  
✅ **User Control** - Users can stop/disable at any time  

---

## Troubleshooting

### Camera Won't Start
- Check browser camera permissions
- Ensure HTTPS (except localhost)
- Try refreshing the page
- Check if camera is in use by another app

### Models Not Loading
- Check internet connection
- Verify CDN is accessible
- Check browser console for errors
- Try clearing browser cache

### Slow Detection
- Close other heavy applications
- Check system resources
- Try with better lighting
- Reduce browser tab count

### No Face Detected
- Ensure face is clearly visible
- Adequate lighting required
- Position face 30-60cm from camera
- Remove sunglasses/masks

---

## Backend Integration

The app integrates with your existing backend API for:

```javascript
// Save mood to database
POST /api/recommendations/{emotion}
Headers: Authorization: Bearer {token}
```

The emotion history is saved server-side for longitudinal tracking and analysis.

---

## Future Enhancements

🔜 Multiple face detection in group settings  
🔜 Facial recognition for student identification  
🔜 Mood trend analysis and reporting  
🔜 Integration with wellness platforms  
🔜 Video recording with emotion timeline  
🔜 Comparative emotion analysis over time  

---

## API Integration Example

To integrate with your backend recommendations system:

```javascript
// emotionSuggestions.js - Service integration
const handleSaveMood = async () => {
  const response = await fetch(
    `${API_URL}/recommendations/${selectedEmotion.toLowerCase()}`,
    {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`
      }
    }
  );
  
  const data = await response.json();
  // Use data.recommendation for additional backend suggestions
};
```

---

## Support & Issues

For issues or questions:
1. Check the troubleshooting section
2. Review browser console for error messages
3. Ensure all dependencies are installed
4. Verify camera and microphone permissions

---

**Version:** 1.0.0  
**Last Updated:** March 2026  
**Status:** Production Ready ✅
