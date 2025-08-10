import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Switch,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function SettingsScreen() {
  const { colors, isDarkMode, toggleTheme } = useTheme();
  
  // Settings state
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [vibrationEnabled, setVibrationEnabled] = useState(true);
  const [notifications, setNotifications] = useState({
    dailyChallenge: true,
    streakReminder: true,
    achievements: true,
    weeklyReport: false,
  });
  const [autoSave, setAutoSave] = useState(true);
  const [showTimer, setShowTimer] = useState(true);
  const [showExplanations, setShowExplanations] = useState(true);

  const handleClearCache = () => {
    Alert.alert(
      'Clear Cache',
      'This will clear all cached data but keep your progress. Continue?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Clear', 
          style: 'destructive',
          onPress: async () => {
            // Clear specific cache items
            await AsyncStorage.multiRemove(['cachedQuestions', 'cachedImages']);
            Alert.alert('Success', 'Cache cleared successfully');
          },
        },
      ]
    );
  };

  const handleResetProgress = () => {
    Alert.alert(
      'Reset Progress',
      'WARNING: This will delete all your progress, achievements, and statistics. This action cannot be undone!',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Reset', 
          style: 'destructive',
          onPress: () => {
            Alert.alert(
              'Are you sure?',
              'Type "RESET" to confirm',
              [
                { text: 'Cancel', style: 'cancel' },
                { 
                  text: 'Confirm Reset', 
                  style: 'destructive',
                  onPress: async () => {
                    await AsyncStorage.multiRemove(['user', 'userStats', 'gameHistory']);
                    Alert.alert('Progress Reset', 'All your data has been cleared.');
                  },
                },
              ]
            );
          },
        },
      ]
    );
  };

  const SettingRow = ({ icon, label, value, onValueChange, type = 'switch' }) => (
    <View style={[styles.settingRow, { borderBottomColor: colors.border }]}>
      <View style={styles.settingLeft}>
        <Ionicons name={icon} size={24} color={colors.primary} />
        <Text style={[styles.settingLabel, { color: colors.text }]}>{label}</Text>
      </View>
      {type === 'switch' ? (
        <Switch
          value={value}
          onValueChange={onValueChange}
          trackColor={{ false: colors.border, true: colors.primary }}
          thumbColor={value ? '#FFFFFF' : '#F4F3F4'}
        />
      ) : (
        <TouchableOpacity onPress={onValueChange}>
          <Ionicons name="chevron-forward" size={24} color={colors.textSecondary} />
        </TouchableOpacity>
      )}
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Appearance */}
        <View style={[styles.section, { backgroundColor: colors.card }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Appearance
          </Text>
          <SettingRow
            icon="moon-outline"
            label="Dark Mode"
            value={isDarkMode}
            onValueChange={toggleTheme}
          />
        </View>

        {/* Game Settings */}
        <View style={[styles.section, { backgroundColor: colors.card }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Game Settings
          </Text>
          <SettingRow
            icon="volume-high-outline"
            label="Sound Effects"
            value={soundEnabled}
            onValueChange={setSoundEnabled}
          />
          <SettingRow
            icon="phone-portrait-outline"
            label="Vibration"
            value={vibrationEnabled}
            onValueChange={setVibrationEnabled}
          />
          <SettingRow
            icon="time-outline"
            label="Show Timer"
            value={showTimer}
            onValueChange={setShowTimer}
          />
          <SettingRow
            icon="bulb-outline"
            label="Show Explanations"
            value={showExplanations}
            onValueChange={setShowExplanations}
          />
          <SettingRow
            icon="save-outline"
            label="Auto-save Progress"
            value={autoSave}
            onValueChange={setAutoSave}
          />
        </View>

        {/* Notifications */}
        <View style={[styles.section, { backgroundColor: colors.card }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Notifications
          </Text>
          <SettingRow
            icon="calendar-outline"
            label="Daily Challenge Reminder"
            value={notifications.dailyChallenge}
            onValueChange={(value) => setNotifications({...notifications, dailyChallenge: value})}
          />
          <SettingRow
            icon="flame-outline"
            label="Streak Reminder"
            value={notifications.streakReminder}
            onValueChange={(value) => setNotifications({...notifications, streakReminder: value})}
          />
          <SettingRow
            icon="medal-outline"
            label="Achievement Unlocked"
            value={notifications.achievements}
            onValueChange={(value) => setNotifications({...notifications, achievements: value})}
          />
          <SettingRow
            icon="stats-chart-outline"
            label="Weekly Report"
            value={notifications.weeklyReport}
            onValueChange={(value) => setNotifications({...notifications, weeklyReport: value})}
          />
        </View>

        {/* Data Management */}
        <View style={[styles.section, { backgroundColor: colors.card }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Data Management
          </Text>
          
          <TouchableOpacity
            style={[styles.actionButton, { borderColor: colors.border }]}
            onPress={handleClearCache}
          >
            <Ionicons name="trash-outline" size={24} color={colors.warning} />
            <Text style={[styles.actionButtonText, { color: colors.text }]}>
              Clear Cache
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.actionButton, styles.dangerButton]}
            onPress={handleResetProgress}
          >
            <Ionicons name="warning-outline" size={24} color={colors.error} />
            <Text style={[styles.actionButtonText, { color: colors.error }]}>
              Reset All Progress
            </Text>
          </TouchableOpacity>
        </View>

        {/* About */}
        <View style={[styles.section, { backgroundColor: colors.card }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            About
          </Text>
          
          <View style={styles.aboutRow}>
            <Text style={[styles.aboutLabel, { color: colors.textSecondary }]}>
              Version
            </Text>
            <Text style={[styles.aboutValue, { color: colors.text }]}>
              1.0.0
            </Text>
          </View>
          
          <View style={styles.aboutRow}>
            <Text style={[styles.aboutLabel, { color: colors.textSecondary }]}>
              Developer
            </Text>
            <Text style={[styles.aboutValue, { color: colors.text }]}>
              TheQuizApp Team
            </Text>
          </View>
          
          <TouchableOpacity style={styles.aboutRow}>
            <Text style={[styles.aboutLabel, { color: colors.textSecondary }]}>
              Privacy Policy
            </Text>
            <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.aboutRow}>
            <Text style={[styles.aboutLabel, { color: colors.textSecondary }]}>
              Terms of Service
            </Text>
            <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.aboutRow}>
            <Text style={[styles.aboutLabel, { color: colors.textSecondary }]}>
              Rate Us
            </Text>
            <Ionicons name="star" size={20} color={colors.warning} />
          </TouchableOpacity>
        </View>

        {/* Support */}
        <View style={[styles.section, { backgroundColor: colors.card }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Support
          </Text>
          
          <TouchableOpacity
            style={[styles.supportButton, { backgroundColor: colors.primary }]}
            onPress={() => Alert.alert('Contact Support', 'Email: support@thequizapp.com')}
          >
            <Ionicons name="mail-outline" size={24} color="#FFFFFF" />
            <Text style={styles.supportButtonText}>Contact Support</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.supportButton, { backgroundColor: colors.success }]}
            onPress={() => Alert.alert('FAQ', 'Visit our website for frequently asked questions')}
          >
            <Ionicons name="help-circle-outline" size={24} color="#FFFFFF" />
            <Text style={styles.supportButtonText}>FAQ</Text>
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
  section: {
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 12,
    overflow: 'hidden',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 12,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingLabel: {
    fontSize: 16,
    marginLeft: 12,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    marginHorizontal: 20,
    marginBottom: 12,
    borderRadius: 8,
    borderWidth: 1,
  },
  actionButtonText: {
    fontSize: 16,
    fontWeight: '500',
    marginLeft: 12,
  },
  dangerButton: {
    borderColor: 'rgba(239, 68, 68, 0.3)',
    backgroundColor: 'rgba(239, 68, 68, 0.05)',
  },
  aboutRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  aboutLabel: {
    fontSize: 14,
  },
  aboutValue: {
    fontSize: 14,
    fontWeight: '500',
  },
  supportButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    marginHorizontal: 20,
    marginBottom: 12,
    borderRadius: 8,
  },
  supportButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginLeft: 8,
  },
});