import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

export const useAppStore = defineStore('app', () => {
    // State
    const isLoading = ref(false);
    const currentPage = ref('welcome');
    const userProgress = ref({
        patternsCompleted: 0,
        totalPatterns: 23,
        achievementsUnlocked: 0,
        studyStreak: 0,
        hoursStudied: 0,
        leaderboardRank: 1,
        lastStudyDate: null as string | null
    });

    // Getters
    const progressPercentage = computed(() => 
        Math.round((userProgress.value.patternsCompleted / userProgress.value.totalPatterns) * 100)
    );

    const isNewUser = computed(() => 
        userProgress.value.patternsCompleted === 0
    );

    const hasStudyStreak = computed(() => 
        userProgress.value.studyStreak > 0
    );

    // Actions
    const setLoading = (loading: boolean) => {
        isLoading.value = loading;
    };

    const setCurrentPage = (page: string) => {
        currentPage.value = page;
    };

    const completePattern = (patternName: string) => {
        userProgress.value.patternsCompleted += 1;
        updateStudyStreak();
        
        // Check for achievements
        checkAchievements();
    };

    const updateStudyStreak = () => {
        const today = new Date().toISOString().split('T')[0];
        const lastStudy = userProgress.value.lastStudyDate;
        
        if (!lastStudy) {
            userProgress.value.studyStreak = 1;
        } else {
            const lastStudyDate = new Date(lastStudy);
            const todayDate = new Date(today);
            const diffTime = todayDate.getTime() - lastStudyDate.getTime();
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            
            if (diffDays === 1) {
                userProgress.value.studyStreak += 1;
            } else if (diffDays > 1) {
                userProgress.value.studyStreak = 1;
            }
        }
        
        userProgress.value.lastStudyDate = today;
    };

    const checkAchievements = () => {
        const achievements = [];
        
        // First pattern achievement
        if (userProgress.value.patternsCompleted === 1) {
            achievements.push('first-pattern');
        }
        
        // Pattern hunter achievement
        if (userProgress.value.patternsCompleted === 5) {
            achievements.push('pattern-hunter');
        }
        
        // Pattern master achievement
        if (userProgress.value.patternsCompleted === userProgress.value.totalPatterns) {
            achievements.push('pattern-master');
        }
        
        // Study streak achievements
        if (userProgress.value.studyStreak === 3) {
            achievements.push('getting-started');
        }
        
        if (userProgress.value.studyStreak === 7) {
            achievements.push('consistent-learner');
        }
        
        if (userProgress.value.studyStreak === 30) {
            achievements.push('dedicated-scholar');
        }
        
        // Add new achievements
        achievements.forEach(achievement => {
            if (!userProgress.value.achievementsUnlocked) {
                userProgress.value.achievementsUnlocked = 0;
            }
            userProgress.value.achievementsUnlocked += 1;
        });
    };

    const resetProgress = () => {
        userProgress.value = {
            patternsCompleted: 0,
            totalPatterns: 23,
            achievementsUnlocked: 0,
            studyStreak: 0,
            lastStudyDate: null
        };
    };

    return {
        // State
        isLoading,
        currentPage,
        userProgress,
        
        // Getters
        progressPercentage,
        isNewUser,
        hasStudyStreak,
        
        // Actions
        setLoading,
        setCurrentPage,
        completePattern,
        updateStudyStreak,
        checkAchievements,
        resetProgress
    };
});
