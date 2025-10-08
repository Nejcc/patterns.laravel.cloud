import { computed } from 'vue';
import { useAppStore } from '@/stores/useAppStore';
import { useAchievementStore } from '@/stores/useAchievementStore';

export const useGamification = () => {
    const appStore = useAppStore();
    const achievementStore = useAchievementStore();
    
    const stats = computed(() => ({
        achievementsUnlocked: achievementStore.unlockedAchievements.length,
        progressPercentage: appStore.progressPercentage,
        hoursStudied: appStore.userProgress.hoursStudied,
        leaderboardRank: appStore.userProgress.leaderboardRank
    }));

    const achievementCategories = computed(() => [
        {
            id: 'pattern-mastery',
            name: 'Pattern Mastery',
            icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10',
            gradient: 'bg-gradient-to-br from-blue-500 to-blue-600',
            achievements: [
                { id: 'first-pattern', name: 'First Pattern', description: 'Complete your first pattern', icon: '🏆', unlocked: false },
                { id: 'pattern-hunter', name: 'Pattern Hunter', description: 'Complete 5 patterns', icon: '🎯', unlocked: false },
                { id: 'pattern-master', name: 'Pattern Master', description: 'Complete all patterns', icon: '👑', unlocked: false }
            ]
        },
        {
            id: 'learning-streaks',
            name: 'Learning Streaks',
            icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6',
            gradient: 'bg-gradient-to-br from-green-500 to-emerald-600',
            achievements: [
                { id: 'getting-started', name: 'Getting Started', description: 'Study for 3 days in a row', icon: '🔥', unlocked: false },
                { id: 'consistent-learner', name: 'Consistent Learner', description: 'Study for 7 days in a row', icon: '⚡', unlocked: false },
                { id: 'dedicated-scholar', name: 'Dedicated Scholar', description: 'Study for 30 days in a row', icon: '💎', unlocked: false }
            ]
        },
        {
            id: 'special-achievements',
            name: 'Special Achievements',
            icon: 'M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z',
            gradient: 'bg-gradient-to-br from-purple-500 to-pink-600',
            achievements: [
                { id: 'speed-learner', name: 'Speed Learner', description: 'Complete a pattern in under 10 minutes', icon: '🚀', unlocked: false },
                { id: 'architect', name: 'Architect', description: 'Design a system using multiple patterns', icon: '🎨', unlocked: false },
                { id: 'pattern-legend', name: 'Pattern Legend', description: 'Master all categories', icon: '🌟', unlocked: false }
            ]
        }
    ]);

    return {
        stats,
        achievementCategories
    };
};
