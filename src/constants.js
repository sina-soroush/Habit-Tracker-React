export const TABS = [
  { id: 'habits', icon: '/icons/Habits.png', name: 'Habits', color: '#00a8b5' },
  { id: 'calendar', icon: '/icons/Calendar.png', name: 'Calendar', color: '#58a6ff' },
  { id: 'statistics', icon: '/icons/Statistics.png', name: 'Statistics', color: '#774898' },
  { id: 'charts', icon: '/icons/Charts.png', name: 'Charts', color: '#de4383' }
]

export const DEFAULT_TAB = 'habits'

export const COLOR_OPTIONS = [
  { name: 'Purple', value: '#6d5dfc' },
  { name: 'Blue', value: '#3b82f6' },
  { name: 'Green', value: '#10b981' },
  { name: 'Pink', value: '#ec4899' },
  { name: 'Orange', value: '#f97316' },
  { name: 'Red', value: '#ef4444' }
]

export const DEFAULT_HABIT_COLOR = COLOR_OPTIONS[0].value

export const GOAL_OPTIONS = [
  { value: 'daily', label: 'Daily' },
  { value: 'weekly', label: 'Weekly' }
]
