import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

export interface Achievement {
    id: string;
    title: string;
    description: string;
    icon: string;
    category: 'pattern-mastery' | 'learning-streaks' | 'special';
    requirements: {
        patternsCompleted?: number;
        studyStreak?: number;
        timeLimit?: number; // in minutes
        patternsInCategory?: string;
    };
    isUnlocked: boolean;
    unlockedAt?: string;
    points: number;
}

export const useAchievementStore = defineStore('achievements', () => {
    // State
    const achievements = ref<Achievement[]>([
        // Pattern Mastery Achievements
        {
            id: 'first-pattern',
            title: 'First Pattern',
            description: 'Complete your first pattern',
            icon: '🏆',
            category: 'pattern-mastery',
            requirements: { patternsCompleted: 1 },
            isUnlocked: false,
            points: 10
        },
        {
            id: 'pattern-hunter',
            title: 'Pattern Hunter',
            description: 'Complete 5 patterns',
            icon: '🎯',
            category: 'pattern-mastery',
            requirements: { patternsCompleted: 5 },
            isUnlocked: false,
            points: 25
        },
        {
            id: 'pattern-master',
            title: 'Pattern Master',
            description: 'Complete all patterns',
            icon: '👑',
            category: 'pattern-mastery',
            requirements: { patternsCompleted: 12 },
            isUnlocked: false,
            points: 100
        },
        {
            id: 'creational-expert',
            title: 'Creational Expert',
            description: 'Master all creational patterns',
            icon: '🏗️',
            category: 'pattern-mastery',
            requirements: { patternsInCategory: 'creational' },
            isUnlocked: false,
            points: 30
        },
        {
            id: 'structural-expert',
            title: 'Structural Expert',
            description: 'Master all structural patterns',
            icon: '🔗',
            category: 'pattern-mastery',
            requirements: { patternsInCategory: 'structural' },
            isUnlocked: false,
            points: 30
        },
        {
            id: 'behavioral-expert',
            title: 'Behavioral Expert',
            description: 'Master all behavioral patterns',
            icon: '🎭',
            category: 'pattern-mastery',
            requirements: { patternsInCategory: 'behavioral' },
            isUnlocked: false,
            points: 30
        },
        
        // Learning Streak Achievements
        {
            id: 'getting-started',
            title: 'Getting Started',
            description: 'Study for 3 days in a row',
            icon: '🔥',
            category: 'learning-streaks',
            requirements: { studyStreak: 3 },
            isUnlocked: false,
            points: 15
        },
        {
            id: 'consistent-learner',
            title: 'Consistent Learner',
            description: 'Study for 7 days in a row',
            icon: '⚡',
            category: 'learning-streaks',
            requirements: { studyStreak: 7 },
            isUnlocked: false,
            points: 35
        },
        {
            id: 'dedicated-scholar',
            title: 'Dedicated Scholar',
            description: 'Study for 30 days in a row',
            icon: '💎',
            category: 'learning-streaks',
            requirements: { studyStreak: 30 },
            isUnlocked: false,
            points: 150
        },
        
        // Special Achievements
        {
            id: 'speed-learner',
            title: 'Speed Learner',
            description: 'Complete a pattern in under 10 minutes',
            icon: '🚀',
            category: 'special',
            requirements: { timeLimit: 10 },
            isUnlocked: false,
            points: 20
        },
        {
            id: 'architect',
            title: 'Architect',
            description: 'Design a system using multiple patterns',
            icon: '🎨',
            category: 'special',
            requirements: {},
            isUnlocked: false,
            points: 50
        },
        {
            id: 'pattern-legend',
            title: 'Pattern Legend',
            description: 'Master all categories',
            icon: '🌟',
            category: 'special',
            requirements: { patternsCompleted: 12 },
            isUnlocked: false,
            points: 200
        }
    ]);

    const totalPoints = ref(0);
    const recentUnlocks = ref<string[]>([]);

    // Getters
    const unlockedAchievements = computed(() => 
        achievements.value.filter(a => a.isUnlocked)
    );

    const lockedAchievements = computed(() => 
        achievements.value.filter(a => !a.isUnlocked)
    );

    const achievementsByCategory = computed(() => ({
        'pattern-mastery': achievements.value.filter(a => a.category === 'pattern-mastery'),
        'learning-streaks': achievements.value.filter(a => a.category === 'learning-streaks'),
        'special': achievements.value.filter(a => a.category === 'special')
    }));

    const unlockedPoints = computed(() => 
        unlockedAchievements.value.reduce((total, achievement) => total + achievement.points, 0)
    );

    const completionPercentage = computed(() => 
        Math.round((unlockedAchievements.value.length / achievements.value.length) * 100)
    );

    // Actions
    const checkAchievements = (userProgress: any) => {
        const newUnlocks: string[] = [];
        
        achievements.value.forEach(achievement => {
            if (!achievement.isUnlocked && checkRequirements(achievement, userProgress)) {
                unlockAchievement(achievement.id);
                newUnlocks.push(achievement.id);
            }
        });
        
        if (newUnlocks.length > 0) {
            recentUnlocks.value = newUnlocks;
            // Clear recent unlocks after 5 seconds
            setTimeout(() => {
                recentUnlocks.value = [];
            }, 5000);
        }
    };

    const checkRequirements = (achievement: Achievement, userProgress: any): boolean => {
        const { requirements } = achievement;
        
        // Check patterns completed
        if (requirements.patternsCompleted && 
            userProgress.patternsCompleted < requirements.patternsCompleted) {
            return false;
        }
        
        // Check study streak
        if (requirements.studyStreak && 
            userProgress.studyStreak < requirements.studyStreak) {
            return false;
        }
        
        // Check time limit (would need to be passed from pattern completion)
        if (requirements.timeLimit && 
            userProgress.lastPatternTime > requirements.timeLimit) {
            return false;
        }
        
        // Check category completion
        if (requirements.patternsInCategory) {
            const categoryPatterns = userProgress.patternsByCategory?.[requirements.patternsInCategory];
            if (!categoryPatterns || categoryPatterns.completed < categoryPatterns.total) {
                return false;
            }
        }
        
        return true;
    };

    const unlockAchievement = (achievementId: string) => {
        const achievement = achievements.value.find(a => a.id === achievementId);
        if (achievement && !achievement.isUnlocked) {
            achievement.isUnlocked = true;
            achievement.unlockedAt = new Date().toISOString();
            totalPoints.value += achievement.points;
        }
    };

    const resetAchievements = () => {
        achievements.value.forEach(achievement => {
            achievement.isUnlocked = false;
            achievement.unlockedAt = undefined;
        });
        totalPoints.value = 0;
        recentUnlocks.value = [];
    };

    const getAchievementById = (id: string) => {
        return achievements.value.find(a => a.id === id);
    };

    const getAchievementsByCategory = (category: string) => {
        return achievements.value.filter(a => a.category === category);
    };

    return {
        // State
        achievements,
        totalPoints,
        recentUnlocks,
        
        // Getters
        unlockedAchievements,
        lockedAchievements,
        achievementsByCategory,
        unlockedPoints,
        completionPercentage,
        
        // Actions
        checkAchievements,
        unlockAchievement,
        resetAchievements,
        getAchievementById,
        getAchievementsByCategory
    };
});
