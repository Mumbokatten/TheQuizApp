export const CATEGORIES = [
  { id: 'general', name: 'General Knowledge', icon: '🧠', color: '#8B5CF6', free: true },
  { id: 'science', name: 'Science & Nature', icon: '🔬', color: '#10B981', free: true },
  { id: 'history', name: 'History', icon: '📜', color: '#F59E0B', free: true },
  { id: 'geography', name: 'Geography', icon: '🌍', color: '#3B82F6', free: true },
  { id: 'sports', name: 'Sports', icon: '⚽', color: '#EF4444', free: true },
  { id: 'movies', name: 'Movies & TV', icon: '🎬', color: '#EC4899', free: true },
  { id: 'music', name: 'Music', icon: '🎵', color: '#14B8A6', free: true },
  { id: 'food', name: 'Food & Drink', icon: '🍔', color: '#F97316', free: true },
  { id: 'technology', name: 'Technology', icon: '💻', color: '#6366F1', free: true },
  { id: 'animals', name: 'Animals', icon: '🦁', color: '#84CC16', free: true },
  { id: 'art', name: 'Art & Literature', icon: '🎨', color: '#A855F7', free: true },
  { id: 'space', name: 'Space & Astronomy', icon: '🚀', color: '#0EA5E9', free: true },
  { id: 'mythology', name: 'Mythology', icon: '⚡', color: '#DC2626', free: true },
  { id: 'gaming', name: 'Video Games', icon: '🎮', color: '#7C3AED', free: true },
  { id: 'mathematics', name: 'Mathematics', icon: '🔢', color: '#2563EB', free: true },
  { id: 'politics', name: 'Politics', icon: '🏛️', color: '#059669', free: true },
  { id: 'fashion', name: 'Fashion & Style', icon: '👗', color: '#DB2777', free: true },
  { id: 'business', name: 'Business & Finance', icon: '💼', color: '#0891B2', free: true },
  { id: 'health', name: 'Health & Medicine', icon: '⚕️', color: '#DC2626', free: true },
  { id: 'language', name: 'Language & Words', icon: '📚', color: '#7C2D12', free: true },
];

export const THEMED_QUIZZES = [
  { id: 'marvel', name: 'Marvel Universe', icon: '🦸', color: '#EF4444', premium: true, price: 2.99 },
  { id: 'harrypotter', name: 'Harry Potter', icon: '⚡', color: '#1E40AF', premium: true, price: 2.99 },
  { id: 'starwars', name: 'Star Wars', icon: '⭐', color: '#FBBF24', premium: true, price: 2.99 },
  { id: 'disney', name: 'Disney Magic', icon: '🏰', color: '#EC4899', premium: true, price: 2.99 },
  { id: '90s', name: '90s Nostalgia', icon: '📼', color: '#8B5CF6', premium: true, price: 2.99 },
];

export const QUIZ_MODES = [
  { 
    id: 'classic', 
    name: 'Classic', 
    description: 'Answer 10, 20, or 30 questions',
    icon: '📝',
    color: '#3B82F6'
  },
  { 
    id: 'quickplay', 
    name: 'Quick Play', 
    description: 'Random 10 questions from all categories',
    icon: '⚡',
    color: '#10B981'
  },
  { 
    id: 'survival', 
    name: 'Survival', 
    description: 'Keep going until 3 wrong answers',
    icon: '💪',
    color: '#EF4444'
  },
  { 
    id: 'timeattack', 
    name: 'Time Attack', 
    description: 'Answer as many as you can in 2 minutes',
    icon: '⏱️',
    color: '#F59E0B'
  },
  { 
    id: 'daily', 
    name: 'Daily Challenge', 
    description: 'New set of 15 questions every day',
    icon: '📅',
    color: '#8B5CF6'
  },
];

export const DIFFICULTY_LEVELS = [
  { id: 'easy', name: 'Easy', multiplier: 1, color: '#10B981' },
  { id: 'medium', name: 'Medium', multiplier: 1.5, color: '#F59E0B' },
  { id: 'hard', name: 'Hard', multiplier: 2, color: '#EF4444' },
  { id: 'expert', name: 'Expert', multiplier: 3, color: '#991B1B' },
];