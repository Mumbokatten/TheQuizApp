import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  SectionList,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { ACHIEVEMENTS, ACHIEVEMENT_CATEGORIES } from '../constants/achievements';

const { width } = Dimensions.get('window');

export default function AchievementsScreen() {
  const { colors } = useTheme();
  const { stats } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState('all');

  const getUnlockedAchievements = () => {
    return stats.achievements || [];
  };

  const getAchievementProgress = () => {
    const unlocked = getUnlockedAchievements().length;
    const total = ACHIEVEMENTS.filter(a => !a.hidden).length;
    return { unlocked, total, percentage: (unlocked / total) * 100 };
  };

  const isAchievementUnlocked = (achievementId) => {
    return getUnlockedAchievements().includes(achievementId);
  };

  const getFilteredAchievements = () => {
    let filtered = ACHIEVEMENTS;
    
    if (selectedCategory !== 'all') {
      filtered = ACHIEVEMENTS.filter(a => a.category === selectedCategory);
    }
    
    // Group by category
    const grouped = {};
    filtered.forEach(achievement => {
      if (!achievement.hidden || isAchievementUnlocked(achievement.id)) {
        if (!grouped[achievement.category]) {
          const category = ACHIEVEMENT_CATEGORIES.find(c => c.id === achievement.category);
          grouped[achievement.category] = {
            title: category?.name || achievement.category,
            color: category?.color || colors.primary,
            data: [],
          };
        }
        grouped[achievement.category].data.push(achievement);
      }
    });
    
    return Object.values(grouped);
  };

  const progress = getAchievementProgress();
  const sections = getFilteredAchievements();

  const renderAchievement = ({ item }) => {
    const unlocked = isAchievementUnlocked(item.id);
    
    return (
      <TouchableOpacity
        style={[
          styles.achievementCard,
          { backgroundColor: colors.card },
          !unlocked && styles.lockedCard,
        ]}
        disabled={!unlocked}
      >
        <View style={[
          styles.achievementIcon,
          { backgroundColor: unlocked ? item.category === 'hidden' ? colors.accent : colors.primary : colors.border },
        ]}>
          <Text style={styles.achievementEmoji}>
            {unlocked ? item.icon : '🔒'}
          </Text>
        </View>
        
        <View style={styles.achievementInfo}>
          <Text style={[
            styles.achievementName,
            { color: unlocked ? colors.text : colors.textSecondary },
          ]}>
            {item.name}
          </Text>
          <Text style={[
            styles.achievementDescription,
            { color: colors.textSecondary },
          ]}>
            {item.description}
          </Text>
          <View style={styles.achievementFooter}>
            <View style={styles.pointsContainer}>
              <Ionicons 
                name="star" 
                size={14} 
                color={unlocked ? colors.warning : colors.textSecondary} 
              />
              <Text style={[
                styles.achievementPoints,
                { color: unlocked ? colors.warning : colors.textSecondary },
              ]}>
                {item.points} pts
              </Text>
            </View>
            {unlocked && item.hidden && (
              <Text style={[styles.hiddenBadge, { color: colors.accent }]}>
                Hidden Achievement
              </Text>
            )}
          </View>
        </View>
        
        {unlocked && (
          <Ionicons name="checkmark-circle" size={24} color={colors.success} />
        )}
      </TouchableOpacity>
    );
  };

  const renderSectionHeader = ({ section }) => (
    <View style={styles.sectionHeader}>
      <View style={[styles.sectionIndicator, { backgroundColor: section.color }]} />
      <Text style={[styles.sectionTitle, { color: colors.text }]}>
        {section.title}
      </Text>
      <Text style={[styles.sectionCount, { color: colors.textSecondary }]}>
        {section.data.filter(a => isAchievementUnlocked(a.id)).length}/{section.data.length}
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Progress Header */}
      <View style={[styles.progressHeader, { backgroundColor: colors.card }]}>
        <View style={styles.progressInfo}>
          <Text style={[styles.progressTitle, { color: colors.text }]}>
            Total Progress
          </Text>
          <Text style={[styles.progressStats, { color: colors.primary }]}>
            {progress.unlocked} / {progress.total} Achievements
          </Text>
        </View>
        
        <View style={styles.progressCircle}>
          <Text style={[styles.progressPercentage, { color: colors.primary }]}>
            {Math.round(progress.percentage)}%
          </Text>
        </View>
      </View>

      {/* Category Filter */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.filterContainer}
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
            All
          </Text>
        </TouchableOpacity>
        
        {ACHIEVEMENT_CATEGORIES.map((cat) => (
          <TouchableOpacity
            key={cat.id}
            style={[
              styles.filterButton,
              { backgroundColor: colors.card },
              selectedCategory === cat.id && { backgroundColor: cat.color },
            ]}
            onPress={() => setSelectedCategory(cat.id)}
          >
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

      {/* Achievements List */}
      <SectionList
        sections={sections}
        renderItem={renderAchievement}
        renderSectionHeader={renderSectionHeader}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        stickySectionHeadersEnabled={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    margin: 20,
    padding: 20,
    borderRadius: 16,
  },
  progressInfo: {
    flex: 1,
  },
  progressTitle: {
    fontSize: 14,
    marginBottom: 4,
  },
  progressStats: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  progressCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressPercentage: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  filterContainer: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
  },
  filterText: {
    fontSize: 14,
    fontWeight: '500',
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 12,
  },
  sectionIndicator: {
    width: 4,
    height: 20,
    borderRadius: 2,
    marginRight: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
  },
  sectionCount: {
    fontSize: 14,
  },
  achievementCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  lockedCard: {
    opacity: 0.6,
  },
  achievementIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  achievementEmoji: {
    fontSize: 24,
  },
  achievementInfo: {
    flex: 1,
  },
  achievementName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  achievementDescription: {
    fontSize: 12,
    marginBottom: 6,
  },
  achievementFooter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pointsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  achievementPoints: {
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  hiddenBadge: {
    fontSize: 10,
    fontWeight: 'bold',
    marginLeft: 12,
  },
});