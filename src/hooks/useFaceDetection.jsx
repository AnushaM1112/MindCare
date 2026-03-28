import { useRef, useState, useEffect, useCallback } from 'react';

export function useFaceDetection() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [detectedEmotion, setDetectedEmotion] = useState(null);
  const [isDetecting, setIsDetecting] = useState(false);
  const modelsLoadedRef = useRef(false);
  const detectionIntervalRef = useRef(null);

  // Load face-api models
  const loadModels = useCallback(async () => {
    try {
      if (modelsLoadedRef.current) return;
      
      const MODEL_URL = 'https://cdn.jsdelivr.net/npm/@vladmandic/face-api/model/';
      
      await Promise.all([
        faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
        faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL),
        faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
        faceapi.nets.faceDescriptorNet.loadFromUri(MODEL_URL),
      ]);
      
      modelsLoadedRef.current = true;
      setIsLoading(false);
    } catch (err) {
      console.error('Error loading models:', err);
      setError('Failed to load face detection models');
      setIsLoading(false);
    }
  }, []);

  // Start webcam
  const startWebcam = useCallback(async () => {
    try {
      setError(null);
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 640, height: 480 },
        audio: false
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      
      await loadModels();
    } catch (err) {
      console.error('Error accessing webcam:', err);
      setError('Unable to access webcam. Please check permissions.');
    }
  }, [loadModels]);

  // Stop webcam
  const stopWebcam = useCallback(() => {
    if (videoRef.current?.srcObject) {
      videoRef.current.srcObject.getTracks().forEach(track => track.stop());
    }
    
    if (detectionIntervalRef.current) {
      clearInterval(detectionIntervalRef.current);
    }
    
    setIsDetecting(false);
  }, []);

  // Detect emotion from face
  const detectEmotion = useCallback(async () => {
    if (!videoRef.current || !canvasRef.current || !modelsLoadedRef.current) return;

    try {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      
      // Get video dimensions
      const displaySize = { width: video.width, height: video.height };
      faceapi.matchDimensions(canvas, displaySize);
      
      // Detect faces with expressions
      const detections = await faceapi
        .detectAllFaces(video, new faceapi.TinyFaceDetectorOptions())
        .withFaceExpressions();
      
      if (detections.length > 0) {
        const detection = detections[0];
        const expressions = detection.expressions;
        
        // Get the emotion with highest confidence
        const emotion = Object.keys(expressions).reduce((a, b) =>
          expressions[a] > expressions[b] ? a : b
        );
        
        setDetectedEmotion({
          emotion,
          confidence: expressions[emotion],
          allExpressions: expressions,
          timestamp: new Date()
        });
        
        // Draw on canvas
        const resizedDetections = faceapi.resizeResults(detections, displaySize);
        canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height);
        faceapi.draw.drawDetections(canvas, resizedDetections);
        faceapi.draw.drawFaceExpressions(canvas, resizedDetections);
      }
    } catch (err) {
      console.error('Error detecting emotion:', err);
    }
  }, []);

  // Start continuous detection
  const startDetection = useCallback(async () => {
    if (!modelsLoadedRef.current) {
      await loadModels();
    }
    
    setIsDetecting(true);
    
    if (detectionIntervalRef.current) {
      clearInterval(detectionIntervalRef.current);
    }
    
    detectionIntervalRef.current = setInterval(() => {
      detectEmotion();
    }, 100);
  }, [loadModels, detectEmotion]);

  // Stop continuous detection
  const stopDetection = useCallback(() => {
    if (detectionIntervalRef.current) {
      clearInterval(detectionIntervalRef.current);
    }
    setIsDetecting(false);
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopWebcam();
    };
  }, [stopWebcam]);

  return {
    videoRef,
    canvasRef,
    isLoading,
    error,
    detectedEmotion,
    isDetecting,
    startWebcam,
    stopWebcam,
    startDetection,
    stopDetection,
    detectEmotion
  };
}
