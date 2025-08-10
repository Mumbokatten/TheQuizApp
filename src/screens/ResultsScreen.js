import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Animated,
  Share,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

export default function ResultsScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { colors } = useTheme();
  const { addCoins, addExperience, unlockAchievement } = useAuth();
  const { result } = route.params;
  
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const coinAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Animate results appearing
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(coinAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start();
    
    // Process rewards
    processRewards();
  }, []);

  const processRewards = async () => {
    // Add coins and experience
    await addCoins(result.coins);
    const { leveledUp, newLevel } = await addExperience(result.experience);
    
    // Check for achievements
    if (result.accuracy === 100) {
      await unlockAchievement('first_perfect');
    }
    
    if (result.maxStreak >= 5) {
      await unlockAchievement('streak_5');
    }
    
    if (result.maxStreak >= 10) {
      await unlockAchievement('streak_10');
    }
    
    if (result.maxStreak >= 20) {
      await unlockAchievement('streak_20');
    }
  };

  const getPerformanceMessage = () => {
    if (result.accuracy === 100) return 'Perfect Score! 🎯';
    if (result.accuracy >= 90) return 'Outstanding! 🌟';
    if (result.accuracy >= 80) return 'Great Job! 👏';
    if (result.accuracy >= 70) return 'Good Work! 👍';
    if (result.accuracy >= 60) return 'Not Bad! 💪';
    return 'Keep Practicing! 📚';
  };

  const getGradeColor = () => {
    if (result.accuracy >= 90) return colors.success;
    if (result.accuracy >= 70) return colors.warning;
    return colors.error;
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `I scored ${result.score} points with ${Math.round(result.accuracy)}% accuracy in TheQuizApp! Can you beat my score? 🧠🏆`,
      });
      await unlockAchievement('share_score');
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  const handlePlayAgain = () => {
    navigation.navigate('CategorySelect', { mode: result.mode });
  };

  const handleHome = () => {
    navigation.navigate('Main');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Performance Message */}
        <Animated.View
          style={[
            styles.performanceContainer,
            {
              transform: [{ scale: scaleAnim }],
              opacity: scaleAnim,
            },
          ]}
        >
          <Text style={[styles.performanceMessage, { color: colors.text }]}>
            {getPerformanceMessage()}
          </Text>
          
          {/* Score Circle */}
          <View style={[styles.scoreCircle, { borderColor: getGradeColor() }]}>
            <Text style={[styles.scoreText, { color: getGradeColor() }]}>
              {Math.round(result.accuracy)}%
            </Text>
            <Text style={[styles.scoreLabel, { color: colors.textSecondary }]}>
              Accuracy
            </Text>
          </View>
        </Animated.View>

        {/* Stats Grid */}
        <Animated.View
          style={[
            styles.statsGrid,
            {
              opacity: fadeAnim,
            },
          ]}
        >
          <View style={[styles.statCard, { backgroundColor: colors.card }]}>
            <Ionicons name="checkmark-circle" size={24} color={colors.success} />
            <Text style={[styles.statCardValue, { color: colors.text }]}>
              {result.correctAnswers}
            </Text>
            <Text style={[styles.statCardLabel, { color: colors.textSecondary }]}>
              Correct
            </Text>
          </View>
          
          <View style={[styles.statCard, { backgroundColor: colors.card }]}>
            <Ionicons name="trophy" size={24} color={colors.warning} />
            <Text style={[styles.statCardValue, { color: colors.text }]}>
              {result.score}
            </Text>
            <Text style={[styles.statCardLabel, { color: colors.textSecondary }]}>
              Score
            </Text>
          </View>
          
          <View style={[styles.statCard, { backgroundColor: colors.card }]}>
            <Ionicons name="time" size={24} color={colors.primary} />
            <Text style={[styles.statCardValue, { color: colors.text }]}>
              {result.timeSpent}s
            </Text>
            <Text style={[styles.statCardLabel, { color: colors.textSecondary }]}>
              Time
            </Text>
          </View>
          
          <View style={[styles.statCard, { backgroundColor: colors.card }]}>
            <Ionicons name="flame" size={24} color={colors.error} />
            <Text style={[styles.statCardValue, { color: colors.text }]}>
              {result.maxStreak}
            </Text>
            <Text style={[styles.statCardLabel, { color: colors.textSecondary }]}>
              Max Streak
            </Text>
          </View>
        </Animated.View>

        {/* Rewards */}
        <Animated.View
          style={[
            styles.rewardsContainer,
            {
              opacity: coinAnim,
              transform: [{
                translateY: coinAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [20, 0],
                }),
              }],
            },
          ]}
        >
          <Text style={[styles.rewardsTitle, { color: colors.text }]}>
            Rewards Earned
          </Text>
          
          <View style={styles.rewardsRow}>
            <View style={[styles.rewardItem, { backgroundColor: colors.warning + '20' }]}>
              <Ionicons name="cash" size={32} color={colors.warning} />
              <Text style={[styles.rewardValue, { color: colors.text }]}>
                +{result.coins}
              </Text>
              <Text style={[styles.rewardLabel, { color: colors.textSecondary }]}>
                Coins
              </Text>
            </View>
            
            <View style={[styles.rewardItem, { backgroundColor: colors.primary + '20' }]}>
              <Ionicons name="trending-up" size={32} color={colors.primary} />
              <Text style={[styles.rewardValue, { color: colors.text }]}>
                +{result.experience}
              </Text>
              <Text style={[styles.rewardLabel, { color: colors.textSecondary }]}>
                XP
              </Text>
            </View>
          </View>
        </Animated.View>

        {/* Question Breakdown */}
        <View style={[styles.breakdownContainer, { backgroundColor: colors.card }]}>
          <Text style={[styles.breakdownTitle, { color: colors.text }]}>
            Question Breakdown
          </Text>
          <View style={styles.breakdownBar}>
            <View 
              style={[
                styles.breakdownFill,
                { 
                  backgroundColor: colors.success,
                  width: `${result.accuracy}%`,
                },
              ]}
            />
          </View>
          <Text style={[styles.breakdownText, { color: colors.textSecondary }]}>
            {result.correctAnswers} out of {result.totalQuestions} questions correct
          </Text>
        </View>

        {/* Action Buttons */}
        <View style={styles.buttonsContainer}>
          <TouchableOpacity
            style={[styles.button, styles.primaryButton, { backgroundColor: colors.primary }]}
            onPress={handlePlayAgain}
          >
            <Ionicons name="refresh" size={24} color="#FFFFFF" />
            <Text style={styles.buttonText}>Play Again</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.button, styles.secondaryButton, { backgroundColor: colors.card }]}
            onPress={handleShare}
          >
            <Ionicons name="share-social" size={24} color={colors.text} />
            <Text style={[styles.buttonText, { color: colors.text }]}>Share</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.button, styles.secondaryButton, { backgroundColor: colors.card }]}
            onPress={handleHome}
          >
            <Ionicons name="home" size={24} color={colors.text} />
            <Text style={[styles.buttonText, { color: colors.text }]}>Home</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  performanceContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  performanceMessage: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 24,
  },
  scoreCircle: {
    width: 150,
    height: 150,
    borderRadius: 75,
    borderWidth: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scoreText: {
    fontSize: 48,
    fontWeight: 'bold',
  },
  scoreLabel: {
    fontSize: 14,
    marginTop: 4,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  statCard: {
    width: '48%',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  statCardValue: {
    fontSize: 24,
    fontWeight: 'bold',
    marginVertical: 8,
  },
  statCardLabel: {
    fontSize: 12,
  },
  rewardsContainer: {
    marginBottom: 24,
  },
  rewardsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  rewardsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  rewardItem: {
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    minWidth: 120,
  },
  rewardValue: {
    fontSize: 20,
    fontWeight: 'bold',
    marginVertical: 8,
  },
  rewardLabel: {
    fontSize: 14,
  },
  breakdownContainer: {
    padding: 20,
    borderRadius: 16,
    marginBottom: 24,
  },
  breakdownTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  breakdownBar: {
    height: 12,
    backgroundColor: 'rgba(0,0,0,0.1)',
    borderRadius: 6,
    overflow: 'hidden',
    marginBottom: 8,
  },
  breakdownFill: {
    height: '100%',
    borderRadius: 6,
  },
  breakdownText: {
    fontSize: 14,
  },
  buttonsContainer: {
    marginTop: 20,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  primaryButton: {
    backgroundColor: '#3B82F6',
  },
  secondaryButton: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginLeft: 8,
  },
});