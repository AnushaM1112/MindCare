import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { Camera, StopCircle, Play, X, Heart, Brain, Lightbulb } from 'lucide-react';
import { useFaceDetection } from '../hooks/useFaceDetection';
import { getEmotionSuggestion } from '../services/emotionSuggestions';

const emotionColors = {
  happy: 'text-yellow-500 bg-yellow-100',
  sad: 'text-blue-500 bg-blue-100',
  angry: 'text-red-500 bg-red-100',
  anxious: 'text-orange-500 bg-orange-100',
  disgusted: 'text-red-600 bg-red-100',
  fearful: 'text-purple-500 bg-purple-100',
  surprised: 'text-pink-500 bg-pink-100',
  neutral: 'text-gray-500 bg-gray-100'
};

export default function FaceRecognition() {
  const {
    videoRef,
    canvasRef,
    isLoading,
    error,
    detectedEmotion,
    isDetecting,
    startWebcam,
    stopWebcam,
    startDetection,
    stopDetection
  } = useFaceDetection();

  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedEmotion, setSelectedEmotion] = useState(null);
  const [emotionHistory, setEmotionHistory] = useState([]);
  const [suggestions, setSuggestions] = useState(null);

  useEffect(() => {
    // Load face-api script from CDN
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/@vladmandic/face-api/dist/face-api.js';
    script.async = true;
    script.onload = () => {
      console.log('face-api loaded');
    };
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const handleStartCamera = async () => {
    await startWebcam();
    await startDetection();
    toast.success('Camera started! Face the camera for emotion detection.');
  };

  const handleStopCamera = () => {
    stopDetection();
    stopWebcam();
    toast.success('Camera stopped');
  };

  const handleAnalyzeEmotion = () => {
    if (detectedEmotion) {
      setSelectedEmotion(detectedEmotion.emotion);
      const suggestion = getEmotionSuggestion(detectedEmotion.emotion);
      setSuggestions(suggestion);
      setShowSuggestions(true);
      
      // Add to history
      const newEntry = {
        emotion: detectedEmotion.emotion,
        confidence: detectedEmotion.confidence,
        timestamp: new Date(),
        allExpressions: detectedEmotion.allExpressions
      };
      setEmotionHistory([...emotionHistory, newEntry]);
      
      toast.success(`Emotion detected: ${detectedEmotion.emotion}`);
    } else {
      toast.error('No face detected. Please make sure your face is visible.');
    }
  };

  const handleSaveMood = async () => {
    if (!selectedEmotion) return;
    
    try {
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      const API_URL = 'http://localhost:5000/api';
      
      const response = await fetch(`${API_URL}/recommendations/${selectedEmotion.toLowerCase()}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('authToken')}`
        }
      });
      
      const data = await response.json();
      if (data.success) {
        toast.success('Mood saved successfully! 🎉');
        setShowSuggestions(false);
      }
    } catch (err) {
      console.error('Error saving mood:', err);
      toast.error('Failed to save mood');
    }
  };

  const emotionColor = emotionColors[selectedEmotion?.toLowerCase()] || 'text-gray-500 bg-gray-100';

  return (
    <div className="w-full">
      <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg p-6 shadow-lg">
        <div className="flex items-center gap-3 mb-6">
          <Brain className="w-8 h-8 text-purple-600" />
          <h2 className="text-3xl font-bold text-gray-800">Facial Emotion Detection</h2>
        </div>

        {/* Status Messages */}
        {isLoading && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-blue-100 border border-blue-300 rounded-lg p-4 mb-4"
          >
            <p className="text-blue-800">Loading face detection models... This may take a moment.</p>
          </motion.div>
        )}

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-red-100 border border-red-300 rounded-lg p-4 mb-4"
          >
            <p className="text-red-800">{error}</p>
          </motion.div>
        )}

        {/* Camera Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Video Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-black rounded-lg overflow-hidden shadow-lg relative"
          >
            <video
              ref={videoRef}
              autoPlay
              playsInline
              width={640}
              height={480}
              className="w-full h-auto"
            />
            <canvas
              ref={canvasRef}
              width={640}
              height={480}
              className="absolute top-0 left-0 w-full h-auto"
            />

            {/* Emotion Display */}
            {detectedEmotion && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute bottom-4 left-4 right-4 bg-black bg-opacity-70 rounded-lg p-4"
              >
                <div className="text-white text-center">
                  <p className="text-lg font-semibold mb-2">Detected Emotion</p>
                  <p className={`text-3xl font-bold ${emotionColor} inline-block rounded-lg px-4 py-2`}>
                    {detectedEmotion.emotion.toUpperCase()}
                  </p>
                  <p className="text-sm text-gray-300 mt-2">
                    Confidence: {(detectedEmotion.confidence * 100).toFixed(1)}%
                  </p>
                </div>
              </motion.div>
            )}
          </motion.div>

          {/* Controls & Info */}
          <div className="flex flex-col justify-between gap-4">
            {/* Control Buttons */}
            <div className="space-y-3">
              {!isDetecting ? (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleStartCamera}
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-green-400 to-green-600 text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center gap-2 hover:shadow-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Camera className="w-5 h-5" />
                  Start Camera
                </motion.button>
              ) : (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleStopCamera}
                  className="w-full bg-gradient-to-r from-red-400 to-red-600 text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center gap-2 hover:shadow-lg transition"
                >
                  <StopCircle className="w-5 h-5" />
                  Stop Camera
                </motion.button>
              )}

              {isDetecting && detectedEmotion && (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleAnalyzeEmotion}
                  className="w-full bg-gradient-to-r from-purple-400 to-purple-600 text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center gap-2 hover:shadow-lg transition"
                >
                  <Lightbulb className="w-5 h-5" />
                  Analyze Emotion
                </motion.button>
              )}
            </div>

            {/* Instructions */}
            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <h3 className="font-semibold text-gray-800 mb-2">📸 Instructions:</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>✓ Click "Start Camera" to begin</li>
                <li>✓ Face the camera clearly</li>
                <li>✓ Allow a few seconds for detection</li>
                <li>✓ Click "Analyze Emotion" when ready</li>
              </ul>
            </div>

            {/* Emotion History */}
            {emotionHistory.length > 0 && (
              <div className="bg-white rounded-lg p-4 border border-gray-200">
                <h3 className="font-semibold text-gray-800 mb-3">📊 Emotion History</h3>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {emotionHistory.slice(-5).reverse().map((entry, idx) => (
                    <div key={idx} className="flex items-center justify-between text-sm bg-gray-50 p-2 rounded">
                      <span className={`font-medium ${emotionColor}`}>
                        {entry.emotion.charAt(0).toUpperCase() + entry.emotion.slice(1)}
                      </span>
                      <span className="text-gray-600 text-xs">
                        {entry.timestamp.toLocaleTimeString()}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* All Emotion Metrics */}
        {detectedEmotion && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-lg p-4 mb-6 border border-gray-200"
          >
            <h3 className="font-semibold text-gray-800 mb-3">📈 Emotion Breakdown:</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {Object.entries(detectedEmotion.allExpressions).map(([emotion, confidence]) => (
                <div key={emotion} className="bg-gray-50 rounded-lg p-3 text-center">
                  <p className="text-sm font-medium text-gray-700 capitalize">{emotion}</p>
                  <p className="text-lg font-bold text-purple-600">
                    {(confidence * 100).toFixed(1)}%
                  </p>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div
                      className="bg-purple-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${confidence * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      {/* Suggestions Modal */}
      <AnimatePresence>
        {showSuggestions && suggestions && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
            onClick={() => setShowSuggestions(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className={`bg-gradient-to-br ${suggestions.primaryColor} rounded-lg shadow-2xl max-w-2xl w-full max-h-96 overflow-y-auto`}
            >
              {/* Header */}
              <div className="bg-black bg-opacity-20 p-6 sticky top-0 flex items-center justify-between border-b">
                <div className="flex items-center gap-3">
                  <span className="text-4xl">{suggestions.emoji}</span>
                  <h2 className="text-2xl font-bold text-white capitalize">
                    {selectedEmotion}
                  </h2>
                </div>
                <button
                  onClick={() => setShowSuggestions(false)}
                  className="text-white hover:bg-white hover:bg-opacity-20 p-2 rounded-full transition"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Content */}
              <div className="p-6 text-white space-y-6">
                {/* Suggestions */}
                <div>
                  <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                    <Heart className="w-5 h-5" />
                    How You Can Feel Better
                  </h3>
                  <ul className="space-y-2">
                    {suggestions.suggestions.map((suggestion, idx) => (
                      <li key={idx} className="flex items-start gap-2 bg-white bg-opacity-20 p-3 rounded-lg">
                        <span className="text-2xl">💡</span>
                        <span>{suggestion}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Activities */}
                <div>
                  <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                    <Brain className="w-5 h-5" />
                    Recommended Activities
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {suggestions.activities.map((activity, idx) => (
                      <motion.div
                        key={idx}
                        whileHover={{ scale: 1.02 }}
                        className="bg-white bg-opacity-20 backdrop-blur-sm p-4 rounded-lg hover:bg-opacity-30 transition"
                      >
                        <div className="flex items-start gap-2 mb-2">
                          <span className="text-2xl">{activity.icon}</span>
                          <div>
                            <h4 className="font-semibold">{activity.title}</h4>
                            <p className="text-sm text-white text-opacity-90">{activity.description}</p>
                          </div>
                        </div>
                        <p className="text-sm text-white text-opacity-75 flex items-center gap-1">
                          ⏱️ {activity.duration}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4 border-t border-white border-opacity-20">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleSaveMood}
                    className="flex-1 bg-white text-purple-600 font-bold py-3 px-4 rounded-lg hover:shadow-lg transition"
                  >
                    Save Mood
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setShowSuggestions(false)}
                    className="flex-1 bg-white bg-opacity-20 text-white font-bold py-3 px-4 rounded-lg hover:bg-opacity-30 transition"
                  >
                    Close
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
