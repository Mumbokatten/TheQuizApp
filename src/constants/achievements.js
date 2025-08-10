export const ACHIEVEMENTS = [
  // Beginner Achievements
  { id: 'first_quiz', name: 'First Steps', description: 'Complete your first quiz', icon: '🎯', points: 10, category: 'beginner' },
  { id: 'first_perfect', name: 'Perfectionist', description: 'Get 100% accuracy in a quiz', icon: '💯', points: 25, category: 'beginner' },
  { id: 'create_account', name: 'Welcome Aboard', description: 'Create an account', icon: '👋', points: 5, category: 'beginner' },
  
  // Streak Achievements
  { id: 'streak_5', name: 'On Fire', description: '5 correct answers in a row', icon: '🔥', points: 15, category: 'streak' },
  { id: 'streak_10', name: 'Unstoppable', description: '10 correct answers in a row', icon: '⚡', points: 30, category: 'streak' },
  { id: 'streak_20', name: 'Legendary Streak', description: '20 correct answers in a row', icon: '🌟', points: 50, category: 'streak' },
  { id: 'streak_50', name: 'Streak Master', description: '50 correct answers in a row', icon: '👑', points: 100, category: 'streak' },
  
  // Speed Achievements
  { id: 'speed_demon', name: 'Speed Demon', description: 'Answer 10 questions in under 30 seconds', icon: '💨', points: 40, category: 'speed' },
  { id: 'quick_thinker', name: 'Quick Thinker', description: 'Answer in under 2 seconds', icon: '⚡', points: 20, category: 'speed' },
  { id: 'lightning_round', name: 'Lightning Round', description: 'Complete a quiz in under 1 minute', icon: '⚡', points: 35, category: 'speed' },
  
  // Category Mastery
  { id: 'category_master', name: 'Category Expert', description: 'Complete all questions in a category', icon: '🏆', points: 50, category: 'mastery' },
  { id: 'science_master', name: 'Science Genius', description: 'Score 100% in 5 science quizzes', icon: '🔬', points: 40, category: 'mastery' },
  { id: 'history_buff', name: 'History Buff', description: 'Score 100% in 5 history quizzes', icon: '📜', points: 40, category: 'mastery' },
  { id: 'polymath', name: 'Polymath', description: 'Score over 80% in all categories', icon: '🧠', points: 100, category: 'mastery' },
  
  // Milestone Achievements
  { id: 'questions_100', name: 'Century', description: 'Answer 100 questions', icon: '💯', points: 25, category: 'milestone' },
  { id: 'questions_500', name: 'Dedicated', description: 'Answer 500 questions', icon: '📚', points: 50, category: 'milestone' },
  { id: 'questions_1000', name: 'Quiz Veteran', description: 'Answer 1000 questions', icon: '🎖️', points: 75, category: 'milestone' },
  { id: 'questions_5000', name: 'Quiz Legend', description: 'Answer 5000 questions', icon: '🏅', points: 150, category: 'milestone' },
  { id: 'questions_10000', name: 'Quiz God', description: 'Answer 10000 questions', icon: '⭐', points: 300, category: 'milestone' },
  
  // Daily Achievements
  { id: 'daily_player', name: 'Daily Player', description: 'Play 7 days in a row', icon: '📅', points: 30, category: 'daily' },
  { id: 'week_warrior', name: 'Week Warrior', description: 'Complete daily challenge 7 days straight', icon: '🗓️', points: 50, category: 'daily' },
  { id: 'month_master', name: 'Monthly Master', description: 'Play every day for a month', icon: '📆', points: 100, category: 'daily' },
  { id: 'early_bird', name: 'Early Bird', description: 'Play before 6 AM', icon: '🌅', points: 15, category: 'daily' },
  { id: 'night_owl', name: 'Night Owl', description: 'Play after midnight', icon: '🦉', points: 15, category: 'daily' },
  
  // Mode Specific
  { id: 'survival_10', name: 'Survivor', description: 'Answer 10 questions in Survival mode', icon: '💪', points: 30, category: 'mode' },
  { id: 'survival_25', name: 'Ultimate Survivor', description: 'Answer 25 questions in Survival mode', icon: '🛡️', points: 60, category: 'mode' },
  { id: 'time_attack_20', name: 'Time Warrior', description: 'Answer 20 questions in Time Attack', icon: '⏱️', points: 40, category: 'mode' },
  { id: 'time_attack_30', name: 'Time Master', description: 'Answer 30 questions in Time Attack', icon: '⏰', points: 70, category: 'mode' },
  
  // Social & Competition
  { id: 'top_10', name: 'Elite Player', description: 'Reach top 10 in weekly leaderboard', icon: '🏆', points: 60, category: 'competition' },
  { id: 'top_3', name: 'Podium Finish', description: 'Reach top 3 in weekly leaderboard', icon: '🥇', points: 100, category: 'competition' },
  { id: 'weekly_winner', name: 'Weekly Champion', description: 'Finish #1 in weekly leaderboard', icon: '👑', points: 150, category: 'competition' },
  { id: 'share_score', name: 'Show Off', description: 'Share your score on social media', icon: '📱', points: 10, category: 'social' },
  
  // Special Achievements
  { id: 'comeback_kid', name: 'Comeback Kid', description: 'Win a quiz after getting first 3 wrong', icon: '💪', points: 45, category: 'special' },
  { id: 'perfect_week', name: 'Perfect Week', description: '7 perfect quizzes in a week', icon: '✨', points: 80, category: 'special' },
  { id: 'coin_collector', name: 'Coin Collector', description: 'Earn 1000 coins', icon: '💰', points: 40, category: 'special' },
  { id: 'rich', name: 'Rich', description: 'Have 5000 coins at once', icon: '💎', points: 60, category: 'special' },
  { id: 'all_modes', name: 'Versatile', description: 'Play all game modes', icon: '🎯', points: 35, category: 'special' },
  { id: 'lucky_guess', name: 'Lucky Guess', description: 'Get 10 correct with less than 3s each', icon: '🍀', points: 25, category: 'special' },
  
  // Hidden Achievements
  { id: 'palindrome', name: 'Palindrome', description: 'Score exactly 12321 points', icon: '🔄', points: 50, category: 'hidden', hidden: true },
  { id: 'all_wrong', name: 'Learning Experience', description: 'Get every question wrong in a quiz', icon: '📚', points: 10, category: 'hidden', hidden: true },
  { id: 'exact_minute', name: 'Perfect Timing', description: 'Finish a quiz in exactly 1:00', icon: '⏱️', points: 30, category: 'hidden', hidden: true },
  { id: 'birthday', name: 'Birthday Quiz', description: 'Play on your birthday', icon: '🎂', points: 25, category: 'hidden', hidden: true },
];

export const ACHIEVEMENT_CATEGORIES = [
  { id: 'beginner', name: 'Getting Started', color: '#10B981' },
  { id: 'streak', name: 'Streaks', color: '#F59E0B' },
  { id: 'speed', name: 'Speed', color: '#3B82F6' },
  { id: 'mastery', name: 'Mastery', color: '#8B5CF6' },
  { id: 'milestone', name: 'Milestones', color: '#EC4899' },
  { id: 'daily', name: 'Daily Player', color: '#14B8A6' },
  { id: 'mode', name: 'Game Modes', color: '#F97316' },
  { id: 'competition', name: 'Competition', color: '#EF4444' },
  { id: 'social', name: 'Social', color: '#06B6D4' },
  { id: 'special', name: 'Special', color: '#A855F7' },
  { id: 'hidden', name: 'Hidden', color: '#6B7280' },
];