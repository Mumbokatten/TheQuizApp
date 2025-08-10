import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  FlatList,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { useGame } from '../context/GameContext';
import { CATEGORIES, QUIZ_MODES } from '../constants/categories';

export default function LeaderboardScreen() {
  const { colors } = useTheme();
  const { user } = useAuth();
  const { getLeaderboard, leaderboard } = useGame();
  
  const [selectedMode, setSelectedMode] = useState('classic');
  const [selectedCategory, setSelectedCategory] = useState('general');
  const [timeframe, setTimeframe] = useState('all'); // all, weekly, daily
  
  // Mock leaderboard data - in production, this would come from a backend
  const [leaderboardData, setLeaderboardData] = useState([
    { rank: 1, name: 'QuizMaster', score: 9850, accuracy: 98, avatar: '👑', isCurrentUser: false },
    { rank: 2, name: 'BrainStorm', score: 9420, accuracy: 95, avatar: '🧠', isCurrentUser: false },
    { rank: 3, name: 'Genius123', score: 8990, accuracy: 92, avatar: '⭐', isCurrentUser: false },
    { rank: 4, name: user?.name || 'You', score: 8500, accuracy: 88, avatar: '😎', isCurrentUser: true },
    { rank: 5, name: 'QuizWhiz', score: 8200, accuracy: 87, avatar: '🎯', isCurrentUser: false },
    { rank: 6, name: 'Knowledge King', score: 7800, accuracy: 85, avatar: '👨‍🎓', isCurrentUser: false },
    { rank: 7, name: 'SmartCookie', score: 7500, accuracy: 83, avatar: '🍪', isCurrentUser: false },
    { rank: 8, name: 'QuizNinja', score: 7200, accuracy: 81, avatar: '🥷', isCurrentUser: false },
    { rank: 9, name: 'BrainBox', score: 6900, accuracy: 79, avatar: '📦', isCurrentUser: false },
    { rank: 10, name: 'QuizAddict', score: 6500, accuracy: 77, avatar: '🎮', isCurrentUser: false },
  ]);

  useEffect(() => {
    loadLeaderboard();
  }, [selectedMode, selectedCategory, timeframe]);

  const loadLeaderboard = async () => {
    // In production, this would fetch from backend
    await getLeaderboard(selectedMode, selectedCategory);
    // For now, we'll use mock data with some randomization
    const shuffled = [...leaderboardData].map(item => ({
      ...item,
      score: item.score + Math.floor(Math.random() * 100) - 50,
    })).sort((a, b) => b.score - a.score);
    
    shuffled.forEach((item, index) => {
      item.rank = index + 1;
    });
    
    setLeaderboardData(shuffled);
  };

  const getMedalEmoji = (rank) => {
    switch(rank) {
      case 1: return '🥇';
      case 2: return '🥈';
      case 3: return '🥉';
      default: return null;
    }
  };

  const renderLeaderboardItem = ({ item }) => {
    const medal = getMedalEmoji(item.rank);
    
    return (
      <View
        style={[
          styles.leaderboardItem,
          { backgroundColor: colors.card },
          item.isCurrentUser && { borderColor: colors.primary, borderWidth: 2 },
          item.rank <= 3 && styles.topThree,
        ]}
      >
        <View style={styles.rankContainer}>
          {medal ? (
            <Text style={styles.medal}>{medal}</Text>
          ) : (
            <Text style={[styles.rank, { color: colors.text }]}>{item.rank}</Text>
          )}
        </View>
        
        <View style={styles.avatar}>
          <Text style={styles.avatarEmoji}>{item.avatar}</Text>
        </View>
        
        <View style={styles.playerInfo}>
          <Text style={[styles.playerName, { color: colors.text }]}>
            {item.name}
            {item.isCurrentUser && ' (You)'}
          </Text>
          <Text style={[styles.playerStats, { color: colors.textSecondary }]}>
            Accuracy: {item.accuracy}%
          </Text>
        </View>
        
        <View style={styles.scoreContainer}>
          <Text style={[styles.score, { color: colors.primary }]}>{item.score}</Text>
          <Text style={[styles.scoreLabel, { color: colors.textSecondary }]}>points</Text>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Filters */}
      <View style={styles.filtersContainer}>
        {/* Timeframe Selector */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.filterRow}
        >
          {['all', 'weekly', 'daily'].map((time) => (
            <TouchableOpacity
              key={time}
              style={[
                styles.filterButton,
                { backgroundColor: colors.card },
                timeframe === time && { backgroundColor: colors.primary },
              ]}
              onPress={() => setTimeframe(time)}
            >
              <Text
                style={[
                  styles.filterText,
                  { color: colors.text },
                  timeframe === time && { color: '#FFFFFF' },
                ]}
              >
                {time.charAt(0).toUpperCase() + time.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Mode Selector */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.filterRow}
        >
          {QUIZ_MODES.map((mode) => (
            <TouchableOpacity
              key={mode.id}
              style={[
                styles.filterButton,
                { backgroundColor: colors.card },
                selectedMode === mode.id && { backgroundColor: colors.primary },
              ]}
              onPress={() => setSelectedMode(mode.id)}
            >
              <Text style={styles.filterEmoji}>{mode.icon}</Text>
              <Text
                style={[
                  styles.filterText,
                  { color: colors.text },
                  selectedMode === mode.id && { color: '#FFFFFF' },
                ]}
              >
                {mode.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Category Selector */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.filterRow}
        >
          <TouchableOpacity
            style={[
              styles.filterButton,
              { backgroundColor: colors.card },
              selectedCategory === 'all' && { backgroundColor: colors.primary },
            ]}
            onPress={() => setSelectedCategory('all')}
          >
            <Text
              style={[
                styles.filterText,
                { color: colors.text },
                selectedCategory === 'all' && { color: '#FFFFFF' },
              ]}
            >
              All Categories
            </Text>
          </TouchableOpacity>
          {CATEGORIES.slice(0, 5).map((cat) => (
            <TouchableOpacity
              key={cat.id}
              style={[
                styles.filterButton,
                { backgroundColor: colors.card },
                selectedCategory === cat.id && { backgroundColor: colors.primary },
              ]}
              onPress={() => setSelectedCategory(cat.id)}
            >
              <Text style={styles.filterEmoji}>{cat.icon}</Text>
              <Text
                style={[
                  styles.filterText,
                  { color: colors.text },
                  selectedCategory === cat.id && { color: '#FFFFFF' },
                ]}
              >
                {cat.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Your Position Card */}
      <View style={[styles.yourPositionCard, { backgroundColor: colors.primary }]}>
        <View style={styles.yourPositionLeft}>
          <Text style={styles.yourPositionLabel}>Your Position</Text>
          <Text style={styles.yourPositionRank}>#4</Text>
        </View>
        <View style={styles.yourPositionRight}>
          <Text style={styles.yourPositionScore}>8,500 points</Text>
          <Text style={styles.yourPositionStats}>88% accuracy • Level 12</Text>
        </View>
      </View>

      {/* Leaderboard List */}
      <FlatList
        data={leaderboardData}
        renderItem={renderLeaderboardItem}
        keyExtractor={(item) => item.rank.toString()}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  filtersContainer: {
    paddingVertical: 10,
  },
  filterRow: {
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
  },
  filterEmoji: {
    fontSize: 16,
    marginRight: 6,
  },
  filterText: {
    fontSize: 14,
    fontWeight: '500',
  },
  yourPositionCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 20,
    marginVertical: 16,
    padding: 16,
    borderRadius: 12,
  },
  yourPositionLeft: {
    flex: 1,
  },
  yourPositionLabel: {
    fontSize: 12,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  yourPositionRank: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  yourPositionRight: {
    alignItems: 'flex-end',
  },
  yourPositionScore: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  yourPositionStats: {
    fontSize: 12,
    color: '#FFFFFF',
    opacity: 0.9,
    marginTop: 4,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  leaderboardItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  topThree: {
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  rankContainer: {
    width: 40,
    alignItems: 'center',
  },
  rank: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  medal: {
    fontSize: 28,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.05)',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 12,
  },
  avatarEmoji: {
    fontSize: 24,
  },
  playerInfo: {
    flex: 1,
  },
  playerName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  playerStats: {
    fontSize: 12,
  },
  scoreContainer: {
    alignItems: 'flex-end',
  },
  score: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  scoreLabel: {
    fontSize: 10,
  },
});