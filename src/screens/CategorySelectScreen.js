import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
  SectionList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useTheme } from '../context/ThemeContext';
import { CATEGORIES, THEMED_QUIZZES } from '../constants/categories';

const { width } = Dimensions.get('window');

export default function CategorySelectScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { colors } = useTheme();
  const { mode } = route.params;
  const [selectedDifficulty, setSelectedDifficulty] = useState('medium');

  const handleCategorySelect = (category) => {
    navigation.navigate('Quiz', {
      mode,
      category: category.id,
      categoryName: category.name,
      difficulty: selectedDifficulty,
      isPremium: category.premium || false,
    });
  };

  const sections = [
    {
      title: 'Free Categories',
      data: CATEGORIES,
    },
    {
      title: 'Themed Quizzes',
      data: THEMED_QUIZZES,
    },
  ];

  const renderCategoryCard = (category) => (
    <TouchableOpacity
      key={category.id}
      style={[
        styles.categoryCard,
        { backgroundColor: colors.card },
        category.premium && styles.premiumCard,
      ]}
      onPress={() => handleCategorySelect(category)}
    >
      <View style={[styles.categoryIcon, { backgroundColor: category.color }]}>
        <Text style={styles.categoryEmoji}>{category.icon}</Text>
      </View>
      <Text style={[styles.categoryName, { color: colors.text }]} numberOfLines={2}>
        {category.name}
      </Text>
      {category.premium && (
        <View style={styles.premiumBadge}>
          <Ionicons name="lock-closed" size={12} color="#FFFFFF" />
          <Text style={styles.premiumPrice}>${category.price}</Text>
        </View>
      )}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Difficulty Selector */}
      <View style={styles.difficultyContainer}>
        <Text style={[styles.difficultyLabel, { color: colors.text }]}>
          Select Difficulty:
        </Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {['easy', 'medium', 'hard', 'expert'].map((diff) => (
            <TouchableOpacity
              key={diff}
              style={[
                styles.difficultyButton,
                { backgroundColor: colors.card },
                selectedDifficulty === diff && {
                  backgroundColor: colors.primary,
                },
              ]}
              onPress={() => setSelectedDifficulty(diff)}
            >
              <Text
                style={[
                  styles.difficultyText,
                  { color: colors.text },
                  selectedDifficulty === diff && { color: '#FFFFFF' },
                ]}
              >
                {diff.charAt(0).toUpperCase() + diff.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {sections.map((section) => (
          <View key={section.title} style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>
                {section.title}
              </Text>
              {section.title === 'Themed Quizzes' && (
                <Text style={[styles.sectionSubtitle, { color: colors.textSecondary }]}>
                  Premium content with unique questions
                </Text>
              )}
            </View>
            <View style={styles.categoriesGrid}>
              {section.data.map(renderCategoryCard)}
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  difficultyContainer: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  difficultyLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  difficultyButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 10,
  },
  difficultyText: {
    fontSize: 14,
    fontWeight: '500',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionHeader: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 14,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  categoryCard: {
    width: (width - 52) / 3,
    aspectRatio: 1,
    padding: 12,
    borderRadius: 16,
    marginBottom: 12,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  premiumCard: {
    borderWidth: 2,
    borderColor: '#F59E0B',
  },
  categoryIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  categoryEmoji: {
    fontSize: 24,
  },
  categoryName: {
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
  },
  premiumBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F59E0B',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  premiumPrice: {
    fontSize: 10,
    color: '#FFFFFF',
    fontWeight: 'bold',
    marginLeft: 2,
  },
});