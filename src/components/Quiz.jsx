import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { CheckCircle, AlertCircle, RotateCcw } from 'lucide-react';

const Quiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [answered, setAnswered] = useState(false);

  const questions = [
    {
      question: "What is the primary benefit of regular exercise for mental health?",
      options: [
        { text: "Releases endorphins that improve mood", correct: true },
        { text: "Helps you lose weight faster", correct: false },
        { text: "Replaces the need for therapy", correct: false },
        { text: "Makes you physically exhausted so you sleep", correct: false }
      ]
    },
    {
      question: "Which breathing technique involves breathing in for 4, holding for 7, and exhaling for 8?",
      options: [
        { text: "Box breathing", correct: false },
        { text: "4-7-8 breathing", correct: true },
        { text: "Equal breathing", correct: false },
        { text: "Lion's breath", correct: false }
      ]
    },
    {
      question: "What is a key indicator that you might need professional mental health support?",
      options: [
        { text: "Feeling sad occasionally", correct: false },
        { text: "Persistent symptoms affecting daily life", correct: true },
        { text: "Having a busy schedule", correct: false },
        { text: "Disagreeing with friends sometimes", correct: false }
      ]
    },
    {
      question: "How many hours of sleep is generally recommended for adults?",
      options: [
        { text: "4-5 hours", correct: false },
        { text: "6-7 hours", correct: false },
        { text: "7-9 hours", correct: true },
        { text: "10+ hours", correct: false }
      ]
    },
    {
      question: "What does mindfulness meditation primarily help with?",
      options: [
        { text: "Controlling other people's thoughts", correct: false },
        { text: "Eliminating all negative emotions", correct: false },
        { text: "Present-moment awareness and stress reduction", correct: true },
        { text: "Predicting the future", correct: false }
      ]
    },
    {
      question: "Which of these is a sign of good mental health?",
      options: [
        { text: "Never experiencing negative emotions", correct: false },
        { text: "Ability to cope with challenges", correct: true },
        { text: "Being perfect at everything", correct: false },
        { text: "Never asking for help", correct: false }
      ]
    },
    {
      question: "What is cognitive behavioral therapy (CBT) primarily focused on?",
      options: [
        { text: "Changing thoughts and behaviors to improve mental health", correct: true },
        { text: "Analyzing childhood memories only", correct: false },
        { text: "Prescribing medications", correct: false },
        { text: "Teaching meditation techniques", correct: false }
      ]
    },
    {
      question: "Which of these is an effective stress management technique?",
      options: [
        { text: "Avoiding all stressful situations", correct: false },
        { text: "Deep breathing and progressive muscle relaxation", correct: true },
        { text: "Ignoring your problems", correct: false },
        { text: "Staying busy 24/7", correct: false }
      ]
    },
    {
      question: "What role does social connection play in mental health?",
      options: [
        { text: "It's not important", correct: false },
        { text: "It reduces stress and improves overall well-being", correct: true },
        { text: "It only matters for extroverts", correct: false },
        { text: "It makes you dependent on others", correct: false }
      ]
    },
    {
      question: "When should you seek professional help for mental health concerns?",
      options: [
        { text: "Only in emergencies", correct: false },
        { text: "When symptoms persist and affect daily functioning", correct: true },
        { text: "Never, you should handle it alone", correct: false },
        { text: "Only if you have a severe diagnosis", correct: false }
      ]
    }
  ];

  const handleAnswerClick = (isCorrect, index) => {
    if (answered) return;
    
    setSelectedAnswer(index);
    setAnswered(true);
    
    if (isCorrect) {
      setScore(score + 1);
      toast.success('Correct! 🎉');
    } else {
      toast.error('Incorrect. Better luck next time! 💪');
    }
  };

  const handleNext = () => {
    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < questions.length) {
      setCurrentQuestion(nextQuestion);
      setSelectedAnswer(null);
      setAnswered(false);
    } else {
      setShowScore(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowScore(false);
    setSelectedAnswer(null);
    setAnswered(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-cyan-50 p-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-800 mb-2">🧠 Mental Health Quiz</h1>
          <p className="text-gray-600">Test your knowledge about mental wellness!</p>
        </motion.div>

        <AnimatePresence mode="wait">
          {showScore ? (
            <motion.div
              key="score"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl p-8 text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 100 }}
                className="w-24 h-24 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-6"
              >
                <span className="text-5xl">🏆</span>
              </motion.div>

              <h2 className="text-3xl font-bold text-gray-800 mb-4">Quiz Complete!</h2>
              
              <div className="bg-gradient-to-r from-emerald-100 to-teal-100 rounded-2xl p-6 mb-6">
                <p className="text-gray-700 mb-2">Your Score</p>
                <p className="text-5xl font-bold text-emerald-600">
                  {score}/{questions.length}
                </p>
                <p className="text-gray-700 mt-2">
                  {Math.round((score / questions.length) * 100)}% Correct
                </p>
              </div>

              <div className="space-y-4 mb-8">
                {score === questions.length && (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="bg-emerald-50 border-2 border-emerald-300 rounded-xl p-4"
                  >
                    <p className="text-emerald-800 font-semibold">🌟 Perfect Score! Amazing knowledge about mental health!</p>
                  </motion.div>
                )}
                
                {score >= questions.length * 0.8 && score < questions.length && (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="bg-blue-50 border-2 border-blue-300 rounded-xl p-4"
                  >
                    <p className="text-blue-800 font-semibold">💙 Great job! You have solid mental health knowledge.</p>
                  </motion.div>
                )}

                {score >= questions.length * 0.6 && score < questions.length * 0.8 && (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="bg-yellow-50 border-2 border-yellow-300 rounded-xl p-4"
                  >
                    <p className="text-yellow-800 font-semibold">👍 Good effort! Keep learning about mental wellness.</p>
                  </motion.div>
                )}

                {score < questions.length * 0.6 && (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="bg-orange-50 border-2 border-orange-300 rounded-xl p-4"
                  >
                    <p className="text-orange-800 font-semibold">💪 Keep learning! Mental health is a journey of discovery.</p>
                  </motion.div>
                )}
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={restartQuiz}
                className="px-8 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all inline-flex items-center gap-2"
              >
                <RotateCcw size={20} />
                Try Again
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="question"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              {/* Progress Bar */}
              <div className="bg-white/80 backdrop-blur-xl rounded-full h-2 shadow-md overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                  transition={{ duration: 0.5 }}
                  className="h-full bg-gradient-to-r from-emerald-500 to-teal-500"
                />
              </div>

              {/* Question Counter */}
              <div className="text-center text-gray-600 font-semibold">
                Question {currentQuestion + 1} of {questions.length}
              </div>

              {/* Question Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl p-8"
              >
                <h2 className="text-2xl font-bold text-gray-800 mb-8">
                  {questions[currentQuestion].question}
                </h2>

                {/* Answer Options */}
                <div className="space-y-4">
                  {questions[currentQuestion].options.map((option, index) => (
                    <motion.button
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      onClick={() => handleAnswerClick(option.correct, index)}
                      disabled={answered}
                      className={`w-full p-4 rounded-xl font-semibold transition-all text-left flex items-center gap-4 ${
                        selectedAnswer === index
                          ? option.correct
                            ? 'bg-emerald-500 text-white shadow-lg'
                            : 'bg-red-500 text-white shadow-lg'
                          : answered && option.correct
                          ? 'bg-emerald-100 border-2 border-emerald-400 text-emerald-800'
                          : 'bg-gray-100 border-2 border-gray-300 text-gray-800 hover:border-emerald-300 cursor-pointer'
                      }`}
                      whileHover={!answered ? { scale: 1.02, x: 5 } : {}}
                      whileTap={!answered ? { scale: 0.98 } : {}}
                    >
                      <span className="text-2xl">
                        {selectedAnswer === index ? (
                          option.correct ? '✅' : '❌'
                        ) : (
                          '○'
                        )}
                      </span>
                      <span>{option.text}</span>
                    </motion.button>
                  ))}
                </div>

                {/* Next Button */}
                {answered && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-8"
                  >
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleNext}
                      className="w-full px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all"
                    >
                      {currentQuestion === questions.length - 1 ? 'See Results' : 'Next Question'} →
                    </motion.button>
                  </motion.div>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Quiz;
