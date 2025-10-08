<script setup lang="ts">
import { Head, Link } from '@inertiajs/vue3';
import WelcomeLayout from '@/layouts/WelcomeLayout.vue';
import NavigationLink from '@/components/NavigationLink.vue';
import { useNavigation } from '@/composables/useNavigation';
import { index as patterns } from '@/routes/patterns';
import { index as examples } from '@/routes/examples';
import { index as learn } from '@/routes/learn';
import { index as about } from '@/routes/about';
import { register } from '@/routes';

const { navigationItems, authButtons, dashboardButton } = useNavigation();

// Static achievement data - like Steam achievements
const stats = {
    achievementsUnlocked: 0,
    progressPercentage: 0,
    hoursStudied: 0,
    leaderboardRank: 1
};

const achievementCategories = [
    {
        id: 'pattern-mastery',
        name: 'Pattern Mastery',
        icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10',
        gradient: 'bg-gradient-to-br from-blue-500 to-blue-600',
        achievements: [
            { id: 'first-pattern', name: 'First Pattern', description: 'Complete your first design pattern', icon: '🏆', unlocked: false, points: 10, hidden: false },
            { id: 'pattern-hunter', name: 'Pattern Hunter', description: 'Complete 5 different patterns', icon: '🎯', unlocked: false, points: 25, hidden: false },
            { id: 'pattern-master', name: 'Pattern Master', description: 'Complete all 23 design patterns', icon: '👑', unlocked: false, points: 100, hidden: false },
            { id: 'creational-expert', name: 'Creational Expert', description: 'Master all Creational patterns', icon: '🏗️', unlocked: false, points: 30, hidden: false },
            { id: 'structural-expert', name: 'Structural Expert', description: 'Master all Structural patterns', icon: '🔧', unlocked: false, points: 30, hidden: false },
            { id: 'behavioral-expert', name: 'Behavioral Expert', description: 'Master all Behavioral patterns', icon: '🎭', unlocked: false, points: 30, hidden: false },
            { id: 'singleton-master', name: 'Singleton Master', description: 'Complete 10 Singleton implementations', icon: '🔒', unlocked: false, points: 40, hidden: false },
            { id: 'factory-fanatic', name: 'Factory Fanatic', description: 'Use Factory pattern 20 times', icon: '🏭', unlocked: false, points: 35, hidden: false },
            { id: 'observer-obsessed', name: 'Observer Obsessed', description: 'Implement Observer pattern 15 times', icon: '👁️', unlocked: false, points: 45, hidden: false }
        ]
    },
    {
        id: 'learning-streaks',
        name: 'Learning Streaks',
        icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6',
        gradient: 'bg-gradient-to-br from-green-500 to-emerald-600',
        achievements: [
            { id: 'getting-started', name: 'Getting Started', description: 'Study for 3 consecutive days', icon: '🔥', unlocked: false, points: 15, hidden: false },
            { id: 'consistent-learner', name: 'Consistent Learner', description: 'Study for 7 consecutive days', icon: '⚡', unlocked: false, points: 35, hidden: false },
            { id: 'dedicated-scholar', name: 'Dedicated Scholar', description: 'Study for 30 consecutive days', icon: '💎', unlocked: false, points: 100, hidden: false },
            { id: 'weekend-warrior', name: 'Weekend Warrior', description: 'Study every weekend for a month', icon: '🗓️', unlocked: false, points: 20, hidden: false },
            { id: 'early-bird', name: 'Early Bird', description: 'Study before 8 AM for 10 days', icon: '🌅', unlocked: false, points: 25, hidden: false },
            { id: 'night-owl', name: 'Night Owl', description: 'Study after 10 PM for 10 days', icon: '🦉', unlocked: false, points: 25, hidden: false },
            { id: 'marathon-learner', name: 'Marathon Learner', description: 'Study for 8+ hours in a single day', icon: '🏃‍♂️', unlocked: false, points: 50, hidden: false },
            { id: 'midnight-coder', name: 'Midnight Coder', description: 'Study at midnight for 7 days', icon: '🌙', unlocked: false, points: 30, hidden: false },
            { id: 'dawn-patrol', name: 'Dawn Patrol', description: 'Study at 5 AM for 5 days', icon: '🌄', unlocked: false, points: 40, hidden: false }
        ]
    },
    {
        id: 'special-achievements',
        name: 'Special Achievements',
        icon: 'M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z',
        gradient: 'bg-gradient-to-br from-purple-500 to-pink-600',
        achievements: [
            { id: 'speed-learner', name: 'Speed Learner', description: 'Complete a pattern in under 10 minutes', icon: '🚀', unlocked: false, points: 50, hidden: false },
            { id: 'architect', name: 'Architect', description: 'Design a system using 3+ patterns', icon: '🎨', unlocked: false, points: 75, hidden: false },
            { id: 'pattern-legend', name: 'Pattern Legend', description: 'Master all pattern categories', icon: '🌟', unlocked: false, points: 150, hidden: false },
            { id: 'code-reviewer', name: 'Code Reviewer', description: 'Review 10 pattern implementations', icon: '👀', unlocked: false, points: 40, hidden: false },
            { id: 'mentor', name: 'Mentor', description: 'Help 5 other learners', icon: '🤝', unlocked: false, points: 60, hidden: false },
            { id: 'perfectionist', name: 'Perfectionist', description: 'Get 100% on all pattern quizzes', icon: '💯', unlocked: false, points: 80, hidden: false },
            { id: 'debug-master', name: 'Debug Master', description: 'Fix 50 bugs in pattern implementations', icon: '🐛', unlocked: false, points: 65, hidden: false },
            { id: 'refactor-king', name: 'Refactor King', description: 'Refactor 20 legacy codebases', icon: '♻️', unlocked: false, points: 70, hidden: false },
            { id: 'documentation-hero', name: 'Documentation Hero', description: 'Write 100 lines of pattern documentation', icon: '📚', unlocked: false, points: 55, hidden: false }
        ]
    },
    {
        id: 'secret-achievements',
        name: 'Secret Achievements',
        icon: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z',
        gradient: 'bg-gradient-to-br from-gray-600 to-gray-800',
        achievements: [
            { id: 'easter-egg', name: 'Easter Egg Hunter', description: 'Find the hidden easter egg in the codebase', icon: '🥚', unlocked: false, points: 100, hidden: true },
            { id: 'konami-code', name: 'Konami Code Master', description: 'Enter the secret code sequence', icon: '⬆️⬆️⬇️⬇️⬅️➡️⬅️➡️🅱️🅰️', unlocked: false, points: 200, hidden: true },
            { id: 'time-traveler', name: 'Time Traveler', description: 'Complete a pattern in the year 1995', icon: '⏰', unlocked: false, points: 300, hidden: true },
            { id: 'matrix-code', name: 'Matrix Code', description: 'See the code like Neo does', icon: '🔮', unlocked: false, points: 250, hidden: true },
            { id: 'infinite-loop', name: 'Infinite Loop Survivor', description: 'Survive an infinite loop for 10 minutes', icon: '♾️', unlocked: false, points: 150, hidden: true },
            { id: 'null-pointer', name: 'Null Pointer Exception', description: 'Cause and fix 100 null pointer exceptions', icon: '💥', unlocked: false, points: 120, hidden: true },
            { id: 'stack-overflow', name: 'Stack Overflow', description: 'Create a stack overflow in your own code', icon: '📚', unlocked: false, points: 180, hidden: true },
            { id: 'memory-leak', name: 'Memory Leak Detective', description: 'Find and fix 50 memory leaks', icon: '🔍', unlocked: false, points: 160, hidden: true },
            { id: 'race-condition', name: 'Race Condition Racer', description: 'Win a race condition 10 times', icon: '🏁', unlocked: false, points: 140, hidden: true }
        ]
    }
];
</script>

<template>
    <WelcomeLayout>
        <Head title="Achievements" />
        
        <div class="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
            <!-- Navigation -->
            <nav class="sticky top-0 z-50 backdrop-blur-md bg-white/80 dark:bg-slate-900/80 border-b border-slate-200/50 dark:border-slate-700/50">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div class="flex justify-between items-center h-16">
                        <div class="flex items-center space-x-3">
                            <div class="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                                <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
                                </svg>
                            </div>
                            <Link href="/" class="text-xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
                                Design Patterns
                            </Link>
                        </div>
                        
                        <!-- Desktop Navigation Menu -->
                        <div class="hidden md:flex items-center space-x-8">
                            <NavigationLink
                                v-for="item in navigationItems"
                                :key="item.label"
                                :href="item.href"
                                :label="item.label"
                                :variant="item.variant"
                                :icon="item.icon"
                            />
                        </div>
                        
                        <!-- Auth Buttons -->
                        <div class="flex items-center space-x-4">
                            <NavigationLink
                                v-if="$page.props.auth.user"
                                :href="dashboardButton.href"
                                :label="dashboardButton.label"
                                :variant="dashboardButton.variant"
                            />
                            <template v-else>
                                <NavigationLink
                                    v-for="button in authButtons"
                                    :key="button.label"
                                    :href="button.href"
                                    :label="button.label"
                                    :variant="button.variant"
                                />
                            </template>
                            
                            <!-- Mobile Menu Button -->
                            <button class="md:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                                <svg class="w-6 h-6 text-slate-600 dark:text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            <!-- Hero Section -->
            <section class="py-24 lg:py-32">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div class="text-center mb-16">
                        <h1 class="text-4xl lg:text-6xl font-bold text-slate-900 dark:text-white mb-6">
                            🏆 Achievements
                        </h1>
                        <p class="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
                            Track your progress and unlock achievements as you master design patterns.
                        </p>
                    </div>
                    
                    
                    <!-- All Achievements List -->
                    <div class="space-y-6">
                        <div 
                            v-for="category in achievementCategories" 
                            :key="category.id"
                            class="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg border border-slate-200 dark:border-slate-700"
                        >
                            <!-- Category Header -->
                            <div class="mb-6">
                                <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-2">{{ category.name }}</h3>
                                <p class="text-sm text-slate-600 dark:text-slate-400">
                                    <span v-if="category.id === 'secret-achievements'">
                                        <span v-if="category.achievements.filter(a => !a.hidden || a.unlocked).length === 0">
                                            <span class="text-slate-500 dark:text-slate-500">Discover secret achievements by exploring the platform</span>
                                        </span>
                                        <span v-else>
                                            {{ category.achievements.filter(a => !a.hidden || a.unlocked).length }} secret achievements unlocked
                                            <span v-if="category.achievements.some(a => a.hidden && !a.unlocked)" class="text-slate-500 dark:text-slate-500">
                                                • {{ category.achievements.filter(a => a.hidden && !a.unlocked).length }} remain hidden
                                            </span>
                                        </span>
                                    </span>
                                    <span v-else>
                                        {{ category.achievements.filter(a => !a.hidden || a.unlocked).length }} achievements
                                        <span v-if="category.achievements.some(a => a.hidden && !a.unlocked)" class="text-slate-500 dark:text-slate-500">
                                            ({{ category.achievements.filter(a => a.hidden && !a.unlocked).length }} hidden)
                                        </span>
                                    </span>
                                </p>
                            </div>
                            
                            <!-- Achievements List -->
                            <div class="space-y-3">
                                <div 
                                    v-for="achievement in category.achievements.filter(a => !a.hidden || a.unlocked)" 
                                    :key="achievement.id"
                                    class="flex items-center justify-between p-4 rounded-xl border transition-all duration-200 hover:shadow-md"
                                    :class="achievement.unlocked 
                                        ? achievement.hidden 
                                            ? 'bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 border-purple-200 dark:border-purple-800' 
                                            : 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800'
                                        : 'bg-slate-50 dark:bg-slate-700 border-slate-200 dark:border-slate-600'"
                                >
                                    <!-- Achievement Info -->
                                    <div class="flex items-center space-x-4">
                                        <div 
                                            class="w-12 h-12 rounded-xl flex items-center justify-center text-xl relative"
                                            :class="achievement.unlocked 
                                                ? achievement.hidden 
                                                    ? 'bg-gradient-to-br from-purple-500 to-pink-500 shadow-lg' 
                                                    : 'bg-green-500 shadow-lg'
                                                : 'bg-slate-300 dark:bg-slate-600'"
                                        >
                                            {{ achievement.icon }}
                                            <div v-if="achievement.hidden && achievement.unlocked" class="absolute -top-1 -right-1 w-4 h-4 bg-yellow-400 rounded-full flex items-center justify-center">
                                                <svg class="w-2.5 h-2.5 text-yellow-900" fill="currentColor" viewBox="0 0 20 20">
                                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                                                </svg>
                                            </div>
                                        </div>
                                        <div class="flex-1">
                                            <div class="flex items-center space-x-2">
                                                <h4 class="font-semibold text-slate-900 dark:text-white text-lg">{{ achievement.name }}</h4>
                                                <span v-if="achievement.hidden" class="text-xs bg-gradient-to-r from-purple-600 to-pink-600 text-white px-2 py-1 rounded-full font-medium shadow-sm">
                                                    🔒 SECRET
                                                </span>
                                            </div>
                                            <p class="text-slate-600 dark:text-slate-400 mt-1">{{ achievement.description }}</p>
                                        </div>
                                    </div>
                                    
                                    <!-- Achievement Status & Points -->
                                    <div class="flex items-center space-x-4">
                                        <div class="text-right">
                                            <div class="text-lg font-bold text-slate-900 dark:text-white">{{ achievement.points }} pts</div>
                                            <div 
                                                class="text-sm font-medium"
                                                :class="achievement.unlocked 
                                                    ? achievement.hidden 
                                                        ? 'text-purple-600 dark:text-purple-400' 
                                                        : 'text-green-600 dark:text-green-400'
                                                    : 'text-slate-500 dark:text-slate-400'"
                                            >
                                                {{ achievement.unlocked ? 'Unlocked' : 'Locked' }}
                                            </div>
                                        </div>
                                        <div 
                                            class="w-3 h-3 rounded-full"
                                            :class="achievement.unlocked 
                                                ? achievement.hidden 
                                                    ? 'bg-gradient-to-r from-purple-500 to-pink-500' 
                                                    : 'bg-green-500'
                                                : 'bg-slate-300 dark:bg-slate-600'"
                                        ></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    </WelcomeLayout>
</template>
