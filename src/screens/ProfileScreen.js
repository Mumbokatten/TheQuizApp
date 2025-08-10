import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { useGame } from '../context/GameContext';

export default function ProfileScreen() {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const { user, stats, signOut } = useAuth();
  const { gameHistory } = useGame();

  const handleSignOut = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Sign Out', 
          style: 'destructive',
          onPress: () => signOut(),
        },
      ]
    );
  };

  const calculateAccuracy = () => {
    if (stats.totalQuestions === 0) return 0;
    return Math.round((stats.correctAnswers / stats.totalQuestions) * 100);
  };

  const getNextLevelXP = () => {
    return stats.level * 100;
  };

  const getLevelProgress = () => {
    const nextLevel = getNextLevelXP();
    return (stats.experience / nextLevel) * 100;
  };

  const StatCard = ({ icon, label, value, color }) => (
    <View style={[styles.statCard, { backgroundColor: colors.card }]}>
      <Ionicons name={icon} size={24} color={color || colors.primary} />
      <Text style={[styles.statValue, { color: colors.text }]}>{value}</Text>
      <Text style={[styles.statLabel, { color: colors.textSecondary }]}>{label}</Text>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <View style={[styles.profileHeader, { backgroundColor: colors.card }]}>
          <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
            <Text style={styles.avatarText}>
              {user?.name ? user.name.charAt(0).toUpperCase() : '?'}
            </Text>
          </View>
          
          <Text style={[styles.userName, { color: colors.text }]}>
            {user?.name || 'Guest Player'}
          </Text>
          
          {user?.email && (
            <Text style={[styles.userEmail, { color: colors.textSecondary }]}>
              {user.email}
            </Text>
          )}
          
          <View style={styles.levelContainer}>
            <Text style={[styles.levelText, { color: colors.text }]}>
              Level {stats.level}
            </Text>
            <View style={[styles.levelBar, { backgroundColor: colors.border }]}>
              <View 
                style={[
                  styles.levelProgress, 
                  { 
                    backgroundColor: colors.primary,
                    width: `${getLevelProgress()}%`,
                  }
                ]}
              />
            </View>
            <Text style={[styles.xpText, { color: colors.textSecondary }]}>
              {stats.experience} / {getNextLevelXP()} XP
            </Text>
          </View>
        </View>

        {/* Quick Stats */}
        <View style={styles.statsGrid}>
          <StatCard 
            icon="trophy" 
            label="Total Score" 
            value={gameHistory.reduce((sum, game) => sum + game.score, 0)}
            color={colors.warning}
          />
          <StatCard 
            icon="cash" 
            label="Coins" 
            value={stats.totalCoins}
            color={colors.success}
          />
          <StatCard 
            icon="flame" 
            label="Streak" 
            value={`${stats.dailyStreak} days`}
            color={colors.error}
          />
          <StatCard 
            icon="medal" 
            label="Achievements" 
            value={stats.achievements.length}
            color={colors.accent}
          />
        </View>

        {/* Detailed Stats */}
        <View style={[styles.section, { backgroundColor: colors.card }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Quiz Statistics
          </Text>
          
          <View style={styles.detailRow}>
            <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>
              Total Questions Answered
            </Text>
            <Text style={[styles.detailValue, { color: colors.text }]}>
              {stats.totalQuestions}
            </Text>
          </View>
          
          <View style={styles.detailRow}>
            <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>
              Correct Answers
            </Text>
            <Text style={[styles.detailValue, { color: colors.text }]}>
              {stats.correctAnswers}
            </Text>
          </View>
          
          <View style={styles.detailRow}>
            <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>
              Overall Accuracy
            </Text>
            <Text style={[styles.detailValue, { color: colors.primary }]}>
              {calculateAccuracy()}%
            </Text>
          </View>
          
          <View style={styles.detailRow}>
            <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>
              Games Played
            </Text>
            <Text style={[styles.detailValue, { color: colors.text }]}>
              {gameHistory.length}
            </Text>
          </View>
          
          <View style={styles.detailRow}>
            <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>
              Best Streak
            </Text>
            <Text style={[styles.detailValue, { color: colors.text }]}>
              {Math.max(...gameHistory.map(g => g.maxStreak || 0), 0)} 🔥
            </Text>
          </View>
        </View>

        {/* Recent Activity */}
        {gameHistory.length > 0 && (
          <View style={[styles.section, { backgroundColor: colors.card }]}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Recent Activity
            </Text>
            {gameHistory.slice(0, 5).map((game, index) => (
              <View key={index} style={styles.activityItem}>
                <View style={styles.activityLeft}>
                  <Text style={[styles.activityCategory, { color: colors.text }]}>
                    {game.category || 'Quick Play'}
                  </Text>
                  <Text style={[styles.activityDate, { color: colors.textSecondary }]}>
                    {new Date(game.date).toLocaleDateString()}
                  </Text>
                </View>
                <View style={styles.activityRight}>
                  <Text style={[styles.activityScore, { color: colors.primary }]}>
                    {game.score} pts
                  </Text>
                  <Text style={[styles.activityAccuracy, { color: colors.textSecondary }]}>
                    {Math.round(game.accuracy)}% accuracy
                  </Text>
                </View>
              </View>
            ))}
          </View>
        )}

        {/* Actions */}
        <View style={styles.actionsContainer}>
          <TouchableOpacity
            style={[styles.actionButton, { backgroundColor: colors.card }]}
            onPress={() => navigation.navigate('Settings')}
          >
            <Ionicons name="settings-outline" size={24} color={colors.text} />
            <Text style={[styles.actionButtonText, { color: colors.text }]}>
              Settings
            </Text>
            <Ionicons name="chevron-forward" size={24} color={colors.textSecondary} />
          </TouchableOpacity>
          
          {user?.provider === 'guest' && (
            <TouchableOpacity
              style={[styles.actionButton, { backgroundColor: colors.primary }]}
              onPress={() => Alert.alert('Upgrade Account', 'Sign in with Google to save your progress across devices!')}
            >
              <Ionicons name="person-add-outline" size={24} color="#FFFFFF" />
              <Text style={[styles.actionButtonText, { color: '#FFFFFF' }]}>
                Create Account
              </Text>
              <Ionicons name="chevron-forward" size={24} color="#FFFFFF" />
            </TouchableOpacity>
          )}
          
          <TouchableOpacity
            style={[styles.actionButton, styles.signOutButton]}
            onPress={handleSignOut}
          >
            <Ionicons name="log-out-outline" size={24} color={colors.error} />
            <Text style={[styles.actionButtonText, { color: colors.error }]}>
              Sign Out
            </Text>
            <Ionicons name="chevron-forward" size={24} color={colors.error} />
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
  profileHeader: {
    alignItems: 'center',
    padding: 24,
    marginBottom: 20,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatarText: {
    fontSize: 32,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    marginBottom: 16,
  },
  levelContainer: {
    width: '100%',
    alignItems: 'center',
  },
  levelText: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  levelBar: {
    width: '80%',
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 4,
  },
  levelProgress: {
    height: '100%',
  },
  xpText: {
    fontSize: 12,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  statCard: {
    width: '48%',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
    marginHorizontal: '1%',
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    marginVertical: 8,
  },
  statLabel: {
    fontSize: 12,
  },
  section: {
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 20,
    borderRadius: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  detailLabel: {
    fontSize: 14,
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '600',
  },
  activityItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.05)',
  },
  activityLeft: {
    flex: 1,
  },
  activityCategory: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 2,
  },
  activityDate: {
    fontSize: 12,
  },
  activityRight: {
    alignItems: 'flex-end',
  },
  activityScore: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  activityAccuracy: {
    fontSize: 12,
  },
  actionsContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  actionButtonText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '500',
    marginLeft: 12,
  },
  signOutButton: {
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.3)',
  },
});