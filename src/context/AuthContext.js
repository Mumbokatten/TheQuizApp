import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as AuthSession from 'expo-auth-session';
import * as WebBrowser from 'expo-web-browser';
import * as Crypto from 'expo-crypto';

WebBrowser.maybeCompleteAuthSession();

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

// For now, we'll use mock auth. In production, replace with real Google OAuth
const GOOGLE_CLIENT_ID = 'YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalQuestions: 0,
    correctAnswers: 0,
    totalCoins: 100, // Start with 100 coins
    level: 1,
    experience: 0,
    achievements: [],
    dailyStreak: 0,
    lastPlayedDate: null,
  });

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      const savedUser = await AsyncStorage.getItem('user');
      const savedStats = await AsyncStorage.getItem('userStats');
      
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      }
      
      if (savedStats) {
        setStats(JSON.parse(savedStats));
      }
    } catch (error) {
      console.error('Error loading user data:', error);
    } finally {
      setLoading(false);
    }
  };

  const saveUserData = async (userData, userStats) => {
    try {
      await AsyncStorage.setItem('user', JSON.stringify(userData));
      await AsyncStorage.setItem('userStats', JSON.stringify(userStats));
    } catch (error) {
      console.error('Error saving user data:', error);
    }
  };

  const signInWithGoogle = async () => {
    // For development, we'll use mock authentication
    // In production, implement real Google OAuth
    const mockUser = {
      id: Crypto.randomUUID(),
      email: 'player@quizapp.com',
      name: 'Quiz Player',
      avatar: null,
      provider: 'google',
      createdAt: new Date().toISOString(),
    };
    
    setUser(mockUser);
    await saveUserData(mockUser, stats);
    return mockUser;
  };

  const signInAsGuest = async () => {
    const guestUser = {
      id: Crypto.randomUUID(),
      email: null,
      name: `Guest_${Math.floor(Math.random() * 9999)}`,
      avatar: null,
      provider: 'guest',
      createdAt: new Date().toISOString(),
    };
    
    setUser(guestUser);
    await saveUserData(guestUser, stats);
    return guestUser;
  };

  const signOut = async () => {
    try {
      await AsyncStorage.multiRemove(['user', 'userStats']);
      setUser(null);
      setStats({
        totalQuestions: 0,
        correctAnswers: 0,
        totalCoins: 100,
        level: 1,
        experience: 0,
        achievements: [],
        dailyStreak: 0,
        lastPlayedDate: null,
      });
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const updateStats = async (newStats) => {
    const updatedStats = { ...stats, ...newStats };
    setStats(updatedStats);
    await AsyncStorage.setItem('userStats', JSON.stringify(updatedStats));
  };

  const addCoins = async (amount) => {
    const newCoins = stats.totalCoins + amount;
    await updateStats({ totalCoins: newCoins });
  };

  const spendCoins = async (amount) => {
    if (stats.totalCoins >= amount) {
      const newCoins = stats.totalCoins - amount;
      await updateStats({ totalCoins: newCoins });
      return true;
    }
    return false;
  };

  const addExperience = async (xp) => {
    let newXP = stats.experience + xp;
    let newLevel = stats.level;
    
    // Level up every 100 XP
    while (newXP >= newLevel * 100) {
      newXP -= newLevel * 100;
      newLevel++;
    }
    
    await updateStats({ 
      experience: newXP, 
      level: newLevel 
    });
    
    return { leveledUp: newLevel > stats.level, newLevel };
  };

  const unlockAchievement = async (achievementId) => {
    if (!stats.achievements.includes(achievementId)) {
      const newAchievements = [...stats.achievements, achievementId];
      await updateStats({ achievements: newAchievements });
      return true;
    }
    return false;
  };

  const updateDailyStreak = async () => {
    const today = new Date().toDateString();
    const lastPlayed = stats.lastPlayedDate ? new Date(stats.lastPlayedDate).toDateString() : null;
    
    let newStreak = stats.dailyStreak;
    
    if (lastPlayed !== today) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      
      if (lastPlayed === yesterday.toDateString()) {
        newStreak++;
      } else if (lastPlayed !== today) {
        newStreak = 1;
      }
      
      await updateStats({ 
        dailyStreak: newStreak,
        lastPlayedDate: new Date().toISOString()
      });
    }
    
    return newStreak;
  };

  return (
    <AuthContext.Provider value={{
      user,
      stats,
      loading,
      signInWithGoogle,
      signInAsGuest,
      signOut,
      updateStats,
      addCoins,
      spendCoins,
      addExperience,
      unlockAchievement,
      updateDailyStreak,
    }}>
      {children}
    </AuthContext.Provider>
  );
};