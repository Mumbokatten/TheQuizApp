import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Alert,
  Animated,
  Dimensions,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useTheme } from '../context/ThemeContext';
import { useGame } from '../context/GameContext';
import { useAuth } from '../context/AuthContext';
import { getQuestions, getRandomQuestions } from '../data/questions';

const { width } = Dimensions.get('window');

export default function QuizScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { colors } = useTheme();
  const { startQuiz, answerQuestion, useFiftyFifty, skipQuestion, endQuiz, currentQuiz } = useGame();
  const { unlockAchievement } = useAuth();
  
  const { mode, category, difficulty = 'medium' } = route.params;
  
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [timer, setTimer] = useState(15);
  const [maxTimer, setMaxTimer] = useState(15);
  const [isAnswered, setIsAnswered] = useState(false);
  const [hiddenOptions, setHiddenOptions] = useState([]);
  const [questionStartTime, setQuestionStartTime] = useState(Date.now());
  
  const progressAnim = useRef(new Animated.Value(0)).current;
  const feedbackAnim = useRef(new Animated.Value(0)).current;
  const timerAnim = useRef(new Animated.Value(1)).current;
  const timerInterval = useRef(null);

  useEffect(() => {
    loadQuestions();
    return () => {
      if (timerInterval.current) {
        clearInterval(timerInterval.current);
      }
    };
  }, []);

  useEffect(() => {
    if (questions.length > 0 && !isAnswered) {
      startTimer();
      setQuestionStartTime(Date.now());
    }
    return () => {
      if (timerInterval.current) {
        clearInterval(timerInterval.current);
      }
    };
  }, [currentQuestionIndex, questions]);

  useEffect(() => {
    if (timer === 0 && !isAnswered) {
      handleTimeUp();
    }
  }, [timer]);

  const loadQuestions = () => {
    let quizQuestions = [];
    
    if (category === 'all' || mode === 'quickplay') {
      quizQuestions = getRandomQuestions(10);
    } else {
      const questionCount = mode === 'daily' ? 15 : 10;
      quizQuestions = getQuestions(category, difficulty, questionCount);
    }
    
    setQuestions(quizQuestions);
    startQuiz(category, mode, difficulty, quizQuestions);
    animateProgress();
  };

  const startTimer = () => {
    if (timerInterval.current) {
      clearInterval(timerInterval.current);
    }
    
    const timeLimit = difficulty === 'easy' ? 20 : difficulty === 'hard' ? 10 : 15;
    setTimer(timeLimit);
    setMaxTimer(timeLimit);
    
    // Reset and animate timer bar
    timerAnim.setValue(1);
    Animated.timing(timerAnim, {
      toValue: 0,
      duration: timeLimit * 1000,
      useNativeDriver: false,
    }).start();
    
    timerInterval.current = setInterval(() => {
      setTimer(prev => {
        if (prev <= 1) {
          clearInterval(timerInterval.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleTimeUp = () => {
    setIsAnswered(true);
    handleAnswer(null);
  };

  const animateProgress = () => {
    Animated.timing(progressAnim, {
      toValue: (currentQuestionIndex + 1) / questions.length,
      duration: 300,
      useNativeDriver: false,
    }).start();
  };

  const handleAnswer = (answerIndex) => {
    if (isAnswered) return;
    
    clearInterval(timerInterval.current);
    timerAnim.stopAnimation(); // Stop the timer animation
    setSelectedAnswer(answerIndex);
    setIsAnswered(true);
    
    const timeSpent = Math.round((Date.now() - questionStartTime) / 1000);
    const result = answerQuestion(answerIndex, timeSpent);
    
    // Show feedback animation
    Animated.sequence([
      Animated.timing(feedbackAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.delay(1500),
      Animated.timing(feedbackAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start(() => {
      moveToNextQuestion();
    });
    
    // Check for achievements
    if (result.isCorrect && timeSpent < 2) {
      unlockAchievement('quick_thinker');
    }
  };

  const moveToNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
      setHiddenOptions([]);
      animateProgress();
    } else {
      finishQuiz();
    }
  };

  const finishQuiz = async () => {
    const result = await endQuiz();
    navigation.replace('Results', { result });
  };

  const handleFiftyFifty = () => {
    if (currentQuiz.lifelines.fiftyFifty > 0 && !isAnswered) {
      const removed = useFiftyFifty();
      if (removed) {
        setHiddenOptions(removed);
      }
    }
  };

  const handleSkip = () => {
    if (currentQuiz.lifelines.skip > 0 && !isAnswered) {
      if (skipQuestion()) {
        moveToNextQuestion();
      }
    }
  };

  const handleQuit = () => {
    Alert.alert(
      'Quit Quiz?',
      'Are you sure you want to quit? Your progress will be lost.',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Quit', 
          style: 'destructive',
          onPress: () => navigation.goBack()
        },
      ]
    );
  };

  if (questions.length === 0) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.loadingContainer}>
          <Text style={[styles.loadingText, { color: colors.text }]}>Loading questions...</Text>
        </View>
      </SafeAreaView>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];
  const isCorrect = isAnswered && selectedAnswer === currentQuestion.correctAnswer;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleQuit} style={styles.quitButton}>
          <Ionicons name="close" size={24} color={colors.text} />
        </TouchableOpacity>
        
        <View style={styles.progressContainer}>
          <View style={[styles.progressBar, { backgroundColor: colors.card }]}>
            <Animated.View
              style={[
                styles.progressFill,
                {
                  backgroundColor: colors.primary,
                  width: progressAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: ['0%', '100%'],
                  }),
                },
              ]}
            />
          </View>
          <Text style={[styles.progressText, { color: colors.textSecondary }]}>
            Question {currentQuestionIndex + 1} of {questions.length}
          </Text>
        </View>
        
        <TouchableOpacity onPress={() => Alert.alert('Timer', `${timer} seconds remaining`)}>
          <Ionicons name="time-outline" size={24} color={colors.primary} />
        </TouchableOpacity>
      </View>

      {/* Timer Bar */}
      <View style={styles.timerBarContainer}>
        <View style={[styles.timerBarBackground, { backgroundColor: colors.card }]}>
          <Animated.View
            style={[
              styles.timerBarFill,
              {
                width: timerAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: ['0%', '100%'],
                }),
              },
            ]}
          >
            <LinearGradient
              colors={
                timer <= 5 
                  ? ['#EF4444', '#DC2626']
                  : timer <= 10 
                  ? ['#F59E0B', '#D97706'] 
                  : ['#10B981', '#059669']
              }
              style={styles.timerGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            />
          </Animated.View>
          
          {/* Timer Text Overlay */}
          <View style={styles.timerTextOverlay}>
            <Text style={[styles.timerSeconds, { color: colors.text }]}>
              {timer}
            </Text>
            <Text style={[styles.timerLabel, { color: colors.textSecondary }]}>
              seconds
            </Text>
          </View>
        </View>
      </View>

      {/* Score and Streak */}
      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Score</Text>
          <Text style={[styles.statValue, { color: colors.primary }]}>{currentQuiz.score}</Text>
        </View>
        {currentQuiz.streak > 0 && (
          <View style={styles.statItem}>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Streak</Text>
            <Text style={[styles.statValue, { color: colors.warning }]}>🔥 {currentQuiz.streak}</Text>
          </View>
        )}
      </View>

      {/* Question */}
      <View style={styles.questionContainer}>
        <Text style={[styles.question, { color: colors.text }]}>
          {currentQuestion.question}
        </Text>
      </View>

      {/* Options */}
      <View style={styles.optionsContainer}>
        {currentQuestion.options.map((option, index) => {
          const isHidden = hiddenOptions.includes(index);
          const isSelected = selectedAnswer === index;
          const isCorrectOption = index === currentQuestion.correctAnswer;
          const showAsCorrect = isAnswered && isCorrectOption;
          const showAsWrong = isAnswered && isSelected && !isCorrectOption;
          
          if (isHidden) return null;
          
          return (
            <TouchableOpacity
              key={index}
              style={[
                styles.optionButton,
                { backgroundColor: colors.card },
                isSelected && { borderColor: colors.primary, borderWidth: 2 },
                showAsCorrect && { backgroundColor: colors.success },
                showAsWrong && { backgroundColor: colors.error },
              ]}
              onPress={() => handleAnswer(index)}
              disabled={isAnswered}
            >
              <Text
                style={[
                  styles.optionText,
                  { color: colors.text },
                  (showAsCorrect || showAsWrong) && { color: '#FFFFFF' },
                ]}
              >
                {option}
              </Text>
              {showAsCorrect && (
                <Ionicons name="checkmark-circle" size={24} color="#FFFFFF" />
              )}
              {showAsWrong && (
                <Ionicons name="close-circle" size={24} color="#FFFFFF" />
              )}
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Explanation (show after answering) */}
      {isAnswered && currentQuestion.explanation && (
        <Animated.View
          style={[
            styles.explanationContainer,
            { backgroundColor: colors.card },
            {
              opacity: feedbackAnim,
              transform: [{
                translateY: feedbackAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [20, 0],
                }),
              }],
            },
          ]}
        >
          <Text style={[styles.explanationText, { color: colors.text }]}>
            💡 {currentQuestion.explanation}
          </Text>
        </Animated.View>
      )}

      {/* Lifelines */}
      <View style={styles.lifelinesContainer}>
        <TouchableOpacity
          style={[
            styles.lifelineButton,
            { backgroundColor: colors.card },
            (currentQuiz.lifelines.fiftyFifty === 0 || isAnswered) && styles.lifelineDisabled,
          ]}
          onPress={handleFiftyFifty}
          disabled={currentQuiz.lifelines.fiftyFifty === 0 || isAnswered}
        >
          <Text style={styles.lifelineEmoji}>50:50</Text>
          <Text style={[styles.lifelineCount, { color: colors.textSecondary }]}>
            {currentQuiz.lifelines.fiftyFifty}
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[
            styles.lifelineButton,
            { backgroundColor: colors.card },
            (currentQuiz.lifelines.skip === 0 || isAnswered) && styles.lifelineDisabled,
          ]}
          onPress={handleSkip}
          disabled={currentQuiz.lifelines.skip === 0 || isAnswered}
        >
          <Text style={styles.lifelineEmoji}>⏭️</Text>
          <Text style={[styles.lifelineCount, { color: colors.textSecondary }]}>
            {currentQuiz.lifelines.skip}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 18,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  quitButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressContainer: {
    flex: 1,
    marginHorizontal: 16,
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 12,
    marginTop: 4,
    textAlign: 'center',
  },
  timerBarContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  timerBarBackground: {
    height: 40,
    borderRadius: 20,
    overflow: 'hidden',
    position: 'relative',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  timerBarFill: {
    height: '100%',
    borderRadius: 20,
    overflow: 'hidden',
  },
  timerGradient: {
    flex: 1,
  },
  timerTextOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  timerSeconds: {
    fontSize: 18,
    fontWeight: 'bold',
    marginRight: 4,
  },
  timerLabel: {
    fontSize: 14,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  statItem: {
    alignItems: 'center',
    marginHorizontal: 20,
  },
  statLabel: {
    fontSize: 12,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 4,
  },
  questionContainer: {
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  question: {
    fontSize: 20,
    fontWeight: '600',
    textAlign: 'center',
    lineHeight: 28,
  },
  optionsContainer: {
    paddingHorizontal: 20,
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  optionText: {
    fontSize: 16,
    flex: 1,
  },
  explanationContainer: {
    marginHorizontal: 20,
    marginTop: 16,
    padding: 16,
    borderRadius: 12,
  },
  explanationText: {
    fontSize: 14,
    lineHeight: 20,
  },
  lifelinesContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    position: 'absolute',
    bottom: 40,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
  },
  lifelineButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 16,
  },
  lifelineDisabled: {
    opacity: 0.3,
  },
  lifelineEmoji: {
    fontSize: 24,
    marginBottom: 4,
  },
  lifelineCount: {
    fontSize: 12,
    fontWeight: 'bold',
  },
});