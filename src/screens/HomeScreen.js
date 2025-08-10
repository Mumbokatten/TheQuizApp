import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
  Animated,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useGame } from '../context/GameContext';
import { QUIZ_MODES } from '../constants/categories';

const { width, height } = Dimensions.get('window');

export default function HomeScreen() {
  const navigation = useNavigation();
  const { user, stats, updateDailyStreak } = useAuth();
  const { colors, isDarkMode } = useTheme();
  const { loadGameHistory, gameHistory } = useGame();
  const [greeting, setGreeting] = useState('');
  
  // Animations
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good Morning');
    else if (hour < 18) setGreeting('Good Afternoon');
    else setGreeting('Good Evening');
    
    updateDailyStreak();
    loadGameHistory();
    
    // Entrance animations
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleModeSelect = (mode) => {
    if (mode.id === 'quickplay') {
      navigation.navigate('Quiz', { mode: mode.id, category: 'all' });
    } else {
      navigation.navigate('CategorySelect', { mode: mode.id });
    }
  };

  const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <LinearGradient
        colors={isDarkMode 
          ? ['#0F0F1E', '#1A1B2E', '#0F0F1E']
          : ['#F8FAFC', '#E0E7FF', '#F8FAFC']
        }
        style={styles.gradientBackground}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />
      
      <SafeAreaView style={styles.safeArea}>
        <ScrollView 
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Animated Header */}
          <Animated.View 
            style={[
              styles.header,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            <View style={styles.headerContent}>
              <View>
                <Text style={[styles.greeting, { color: colors.textSecondary }]}>
                  {greeting} ✨
                </Text>
                <Text style={[styles.headerTitle, { color: colors.text }]}>
                  {user?.name?.split(' ')[0]}
                </Text>
                <Text style={[styles.headerSubtitle, { color: colors.textTertiary }]}>
                  Ready to challenge yourself?
                </Text>
              </View>
              <TouchableOpacity
                onPress={() => navigation.navigate('Settings')}
                style={[styles.settingsButton, { backgroundColor: colors.card }]}
              >
                <Ionicons name="settings-outline" size={22} color={colors.primary} />
              </TouchableOpacity>
            </View>
          </Animated.View>

          {/* Stats Cards with Gradient */}
          <Animated.View 
            style={[
              styles.statsWrapper,
              {
                opacity: fadeAnim,
                transform: [{ scale: scaleAnim }],
              },
            ]}
          >
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.statsContainer}
              contentContainerStyle={styles.statsContent}
            >
              <TouchableOpacity activeOpacity={0.9}>
                <LinearGradient
                  colors={['#F59E0B', '#EF4444']}
                  style={styles.statCard}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <View style={styles.statCardInner}>
                    <Ionicons name="flame" size={28} color="#FFFFFF" />
                    <View style={styles.statTextContainer}>
                      <Text style={styles.statValue}>{stats.dailyStreak}</Text>
                      <Text style={styles.statLabel}>Day Streak</Text>
                    </View>
                  </View>
                  <View style={styles.statCardGlow} />
                </LinearGradient>
              </TouchableOpacity>
              
              <TouchableOpacity activeOpacity={0.9}>
                <LinearGradient
                  colors={['#3B82F6', '#8B5CF6']}
                  style={styles.statCard}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <View style={styles.statCardInner}>
                    <Ionicons name="cash" size={28} color="#FFFFFF" />
                    <View style={styles.statTextContainer}>
                      <Text style={styles.statValue}>{stats.totalCoins}</Text>
                      <Text style={styles.statLabel}>Coins</Text>
                    </View>
                  </View>
                </LinearGradient>
              </TouchableOpacity>
              
              <TouchableOpacity activeOpacity={0.9}>
                <LinearGradient
                  colors={['#10B981', '#14B8A6']}
                  style={styles.statCard}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <View style={styles.statCardInner}>
                    <Ionicons name="trending-up" size={28} color="#FFFFFF" />
                    <View style={styles.statTextContainer}>
                      <Text style={styles.statValue}>Lvl {stats.level}</Text>
                      <Text style={styles.statLabel}>{stats.experience} XP</Text>
                    </View>
                  </View>
                </LinearGradient>
              </TouchableOpacity>
              
              <TouchableOpacity activeOpacity={0.9}>
                <LinearGradient
                  colors={['#EC4899', '#A855F7']}
                  style={styles.statCard}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <View style={styles.statCardInner}>
                    <Ionicons name="medal" size={28} color="#FFFFFF" />
                    <View style={styles.statTextContainer}>
                      <Text style={styles.statValue}>{stats.achievements.length}</Text>
                      <Text style={styles.statLabel}>Achievements</Text>
                    </View>
                  </View>
                </LinearGradient>
              </TouchableOpacity>
            </ScrollView>
          </Animated.View>

          {/* Quiz Modes */}
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Play Mode
            </Text>
            <View style={styles.modesGrid}>
              {QUIZ_MODES.map((mode, index) => (
                <Animated.View
                  key={mode.id}
                  style={{
                    opacity: fadeAnim,
                    transform: [{
                      translateY: fadeAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [50, 0],
                      }),
                    }],
                  }}
                >
                  <TouchableOpacity
                    style={[
                      styles.modeCard,
                      { 
                        backgroundColor: colors.card,
                        borderColor: colors.border,
                        shadowColor: colors.shadowColor,
                      },
                    ]}
                    onPress={() => handleModeSelect(mode)}
                    activeOpacity={0.8}
                  >
                    <LinearGradient
                      colors={[mode.color + '20', mode.color + '10']}
                      style={styles.modeCardGradient}
                    >
                      <View style={[styles.modeIcon, { backgroundColor: mode.color + '15' }]}>
                        <Text style={styles.modeEmoji}>{mode.icon}</Text>
                      </View>
                      <Text style={[styles.modeName, { color: colors.text }]}>
                        {mode.name}
                      </Text>
                      <Text style={[styles.modeDescription, { color: colors.textTertiary }]}>
                        {mode.description}
                      </Text>
                    </LinearGradient>
                  </TouchableOpacity>
                </Animated.View>
              ))}
            </View>
          </View>

          {/* Recent Games */}
          {gameHistory.length > 0 && (
            <Animated.View 
              style={[
                styles.section,
                {
                  opacity: fadeAnim,
                },
              ]}
            >
              <View style={styles.sectionHeader}>
                <Text style={[styles.sectionTitle, { color: colors.text }]}>
                  Recent Activity
                </Text>
                <TouchableOpacity>
                  <Text style={[styles.seeAll, { color: colors.primary }]}>
                    See All →
                  </Text>
                </TouchableOpacity>
              </View>
              
              {gameHistory.slice(0, 3).map((game, index) => (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.recentGameCard,
                    { 
                      backgroundColor: colors.card,
                      borderColor: colors.border,
                    },
                  ]}
                  activeOpacity={0.8}
                >
                  <View style={styles.recentGameLeft}>
                    <View style={[styles.categoryBadge, { backgroundColor: colors.primary + '15' }]}>
                      <Text style={styles.categoryEmoji}>
                        {game.mode === 'quickplay' ? '⚡' : '📚'}
                      </Text>
                    </View>
                    <View style={styles.recentGameInfo}>
                      <Text style={[styles.recentGameCategory, { color: colors.text }]}>
                        {game.category || 'Quick Play'}
                      </Text>
                      <Text style={[styles.recentGameStats, { color: colors.textSecondary }]}>
                        {game.correctAnswers}/{game.totalQuestions} correct • {game.timeSpent}s
                      </Text>
                    </View>
                  </View>
                  <View style={styles.recentGameScore}>
                    <Text style={[styles.recentGamePoints, { color: colors.primary }]}>
                      {game.score}
                    </Text>
                    <Text style={[styles.recentGameAccuracy, { color: colors.textTertiary }]}>
                      {Math.round(game.accuracy)}%
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}
            </Animated.View>
          )}
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradientBackground: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  },
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? 40 : 20,
    paddingBottom: 20,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  greeting: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 4,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 15,
    marginTop: 2,
  },
  settingsButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  statsWrapper: {
    marginBottom: 24,
  },
  statsContainer: {
    paddingVertical: 8,
  },
  statsContent: {
    paddingHorizontal: 20,
  },
  statCard: {
    width: 140,
    height: 100,
    borderRadius: 20,
    marginRight: 12,
    padding: 1,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  statCardInner: {
    flex: 1,
    padding: 16,
    justifyContent: 'space-between',
  },
  statCardGlow: {
    position: 'absolute',
    top: -2,
    left: -2,
    right: -2,
    bottom: -2,
    borderRadius: 20,
    opacity: 0.3,
  },
  statTextContainer: {
    marginTop: 8,
  },
  statValue: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  statLabel: {
    fontSize: 12,
    color: '#FFFFFF',
    opacity: 0.9,
    marginTop: 2,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  seeAll: {
    fontSize: 14,
    fontWeight: '600',
  },
  modesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  modeCard: {
    width: (width - 48) / 2,
    marginBottom: 12,
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    ...Platform.select({
      ios: {
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  modeCardGradient: {
    padding: 18,
    alignItems: 'center',
  },
  modeIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  modeEmoji: {
    fontSize: 28,
  },
  modeName: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 6,
  },
  modeDescription: {
    fontSize: 11,
    textAlign: 'center',
    lineHeight: 16,
  },
  recentGameCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    marginBottom: 10,
    borderWidth: 1,
  },
  recentGameLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  categoryBadge: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  categoryEmoji: {
    fontSize: 20,
  },
  recentGameInfo: {
    flex: 1,
  },
  recentGameCategory: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 4,
  },
  recentGameStats: {
    fontSize: 12,
  },
  recentGameScore: {
    alignItems: 'flex-end',
  },
  recentGamePoints: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  recentGameAccuracy: {
    fontSize: 12,
    fontWeight: '500',
  },
});