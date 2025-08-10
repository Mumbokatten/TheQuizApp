import React, { createContext, useState, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const GameContext = createContext();

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within GameProvider');
  }
  return context;
};

export const GameProvider = ({ children }) => {
  const [currentQuiz, setCurrentQuiz] = useState({
    category: null,
    mode: 'classic',
    difficulty: 'medium',
    questions: [],
    currentQuestionIndex: 0,
    answers: [],
    score: 0,
    timeSpent: 0,
    streak: 0,
    maxStreak: 0,
    lifelines: {
      fiftyFifty: 1,
      skip: 3,
    },
    startTime: null,
  });

  const [gameHistory, setGameHistory] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);

  const startQuiz = (category, mode, difficulty, questions) => {
    setCurrentQuiz({
      category,
      mode,
      difficulty,
      questions,
      currentQuestionIndex: 0,
      answers: [],
      score: 0,
      timeSpent: 0,
      streak: 0,
      maxStreak: 0,
      lifelines: {
        fiftyFifty: 1,
        skip: 3,
      },
      startTime: Date.now(),
    });
  };

  const answerQuestion = (answer, timeSpent) => {
    const currentQuestion = currentQuiz.questions[currentQuiz.currentQuestionIndex];
    const isCorrect = answer === currentQuestion.correctAnswer;
    
    let points = 0;
    let newStreak = currentQuiz.streak;
    
    if (isCorrect) {
      // Base points
      points = 10;
      
      // Difficulty multiplier
      const difficultyMultipliers = { easy: 1, medium: 1.5, hard: 2, expert: 3 };
      points *= difficultyMultipliers[currentQuiz.difficulty] || 1;
      
      // Time bonus (if answered quickly)
      if (timeSpent < 5) {
        points += 5;
      } else if (timeSpent < 10) {
        points += 2;
      }
      
      // Streak bonus
      newStreak++;
      if (newStreak >= 5) {
        points *= 1.5;
      } else if (newStreak >= 10) {
        points *= 2;
      }
      
      points = Math.round(points);
    } else {
      newStreak = 0;
    }
    
    const newAnswers = [...currentQuiz.answers, {
      questionId: currentQuestion.id,
      answer,
      isCorrect,
      timeSpent,
      points,
    }];
    
    setCurrentQuiz({
      ...currentQuiz,
      answers: newAnswers,
      score: currentQuiz.score + points,
      timeSpent: currentQuiz.timeSpent + timeSpent,
      streak: newStreak,
      maxStreak: Math.max(currentQuiz.maxStreak, newStreak),
      currentQuestionIndex: currentQuiz.currentQuestionIndex + 1,
    });
    
    return { isCorrect, points };
  };

  const useFiftyFifty = () => {
    if (currentQuiz.lifelines.fiftyFifty > 0) {
      setCurrentQuiz({
        ...currentQuiz,
        lifelines: {
          ...currentQuiz.lifelines,
          fiftyFifty: currentQuiz.lifelines.fiftyFifty - 1,
        },
      });
      
      const currentQuestion = currentQuiz.questions[currentQuiz.currentQuestionIndex];
      const correctAnswer = currentQuestion.correctAnswer;
      const wrongAnswers = currentQuestion.options
        .map((_, index) => index)
        .filter(index => index !== correctAnswer);
      
      // Remove 2 wrong answers randomly
      const toRemove = [];
      for (let i = 0; i < 2 && wrongAnswers.length > 0; i++) {
        const randomIndex = Math.floor(Math.random() * wrongAnswers.length);
        toRemove.push(wrongAnswers[randomIndex]);
        wrongAnswers.splice(randomIndex, 1);
      }
      
      return toRemove;
    }
    return null;
  };

  const skipQuestion = () => {
    if (currentQuiz.lifelines.skip > 0) {
      setCurrentQuiz({
        ...currentQuiz,
        lifelines: {
          ...currentQuiz.lifelines,
          skip: currentQuiz.lifelines.skip - 1,
        },
        currentQuestionIndex: currentQuiz.currentQuestionIndex + 1,
      });
      return true;
    }
    return false;
  };

  const endQuiz = async () => {
    const totalTime = Date.now() - currentQuiz.startTime;
    const correctAnswers = currentQuiz.answers.filter(a => a.isCorrect).length;
    const accuracy = currentQuiz.answers.length > 0 
      ? (correctAnswers / currentQuiz.answers.length) * 100 
      : 0;
    
    const result = {
      category: currentQuiz.category,
      mode: currentQuiz.mode,
      difficulty: currentQuiz.difficulty,
      score: currentQuiz.score,
      correctAnswers,
      totalQuestions: currentQuiz.answers.length,
      accuracy,
      timeSpent: Math.round(totalTime / 1000),
      maxStreak: currentQuiz.maxStreak,
      coins: Math.floor(currentQuiz.score / 10),
      experience: Math.floor(currentQuiz.score / 5),
      date: new Date().toISOString(),
    };
    
    // Save to history
    const history = await loadGameHistory();
    history.unshift(result);
    if (history.length > 50) history.pop(); // Keep only last 50 games
    await AsyncStorage.setItem('gameHistory', JSON.stringify(history));
    setGameHistory(history);
    
    // Update leaderboard
    await updateLeaderboard(result);
    
    return result;
  };

  const loadGameHistory = async () => {
    try {
      const saved = await AsyncStorage.getItem('gameHistory');
      if (saved) {
        const history = JSON.parse(saved);
        setGameHistory(history);
        return history;
      }
    } catch (error) {
      console.error('Error loading game history:', error);
    }
    return [];
  };

  const updateLeaderboard = async (result) => {
    try {
      // For now, just update local leaderboard
      // In production, this would sync with a backend
      const leaderboardKey = `leaderboard_${result.mode}_${result.category}`;
      const saved = await AsyncStorage.getItem(leaderboardKey);
      let board = saved ? JSON.parse(saved) : [];
      
      board.push({
        score: result.score,
        accuracy: result.accuracy,
        date: result.date,
        userName: 'You', // Will be replaced with actual username
      });
      
      board.sort((a, b) => b.score - a.score);
      board = board.slice(0, 100); // Keep top 100
      
      await AsyncStorage.setItem(leaderboardKey, JSON.stringify(board));
      setLeaderboard(board);
    } catch (error) {
      console.error('Error updating leaderboard:', error);
    }
  };

  const getLeaderboard = async (mode, category) => {
    try {
      const leaderboardKey = `leaderboard_${mode}_${category}`;
      const saved = await AsyncStorage.getItem(leaderboardKey);
      if (saved) {
        const board = JSON.parse(saved);
        setLeaderboard(board);
        return board;
      }
    } catch (error) {
      console.error('Error loading leaderboard:', error);
    }
    return [];
  };

  return (
    <GameContext.Provider value={{
      currentQuiz,
      gameHistory,
      leaderboard,
      startQuiz,
      answerQuestion,
      useFiftyFifty,
      skipQuestion,
      endQuiz,
      loadGameHistory,
      getLeaderboard,
    }}>
      {children}
    </GameContext.Provider>
  );
};