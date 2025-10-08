<script setup lang="ts">
import { Head } from '@inertiajs/vue3';
import WelcomeLayout from '@/layouts/WelcomeLayout.vue';
import NavigationLink from '@/components/NavigationLink.vue';
import Button from '@/components/Button.vue';
import FeatureCard from '@/components/FeatureCard.vue';
import { useNavigation } from '@/composables/useNavigation';
import { useFeatures } from '@/composables/useFeatures';
import { useGamification } from '@/composables/useGamification';
import { index as achievements } from '@/routes/achievements';
import { index as patterns } from '@/routes/patterns';
import { index as examples } from '@/routes/examples';
import { index as learn } from '@/routes/learn';
import { index as about } from '@/routes/about';
import { register } from '@/routes';

const { navigationItems, authButtons, dashboardButton, heroButtons, ctaButton, achievementButton } = useNavigation();
const { patternCategories, learningLevels, exampleCategories } = useFeatures();
const { stats, achievementCategories } = useGamification();
</script>

<template>
    <WelcomeLayout>
        <Head title="Design Patterns">
            <link rel="preconnect" href="https://rsms.me/" />
            <link rel="stylesheet" href="https://rsms.me/inter/inter.css" />
        </Head>
        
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
                            <h1 class="text-xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
                                Design Patterns
                            </h1>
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
        <section class="relative h-screen flex items-center justify-center overflow-hidden">
            <!-- Animated Background -->
            <div class="absolute inset-0 -z-10">
                <!-- Gradient Background -->
                <div class="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-cyan-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900"></div>
                
                <!-- Floating Geometric Shapes -->
                <div class="absolute top-20 left-20 w-32 h-32 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-3xl rotate-12 animate-float"></div>
                <div class="absolute top-40 right-32 w-24 h-24 bg-gradient-to-br from-green-400/20 to-blue-400/20 rounded-full animate-float-delayed"></div>
                <div class="absolute bottom-32 left-1/4 w-40 h-40 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-2xl rotate-45 animate-float-slow"></div>
                <div class="absolute bottom-20 right-20 w-28 h-28 bg-gradient-to-br from-cyan-400/20 to-blue-400/20 rounded-full animate-float"></div>
                
                <!-- Grid Dots -->
                <div class="absolute inset-0 opacity-20">
                    <div class="grid grid-cols-12 grid-rows-8 h-full w-full">
                        <div v-for="i in 96" :key="i" class="w-1 h-1 bg-blue-400 rounded-full animate-pulse" :style="`animation-delay: ${i * 0.1}s`"></div>
                    </div>
                </div>
                
                <!-- Floating Code Elements -->
                <div class="absolute top-1/4 left-1/3 text-6xl text-blue-200/30 dark:text-blue-800/30 font-mono animate-bounce" style="animation-delay: 0.5s">{</div>
                <div class="absolute top-1/2 right-1/4 text-4xl text-purple-200/30 dark:text-purple-800/30 font-mono animate-bounce" style="animation-delay: 1s">}</div>
                <div class="absolute bottom-1/3 left-1/2 text-5xl text-green-200/30 dark:text-green-800/30 font-mono animate-bounce" style="animation-delay: 1.5s">;</div>
            </div>
            
            <!-- Content -->
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div class="grid lg:grid-cols-2 gap-12 items-center">
                    <!-- Left Content -->
                    <div class="text-left">
                        <div class="inline-flex items-center px-4 py-2 rounded-full bg-white/80 dark:bg-slate-800/80 border border-slate-200/50 dark:border-slate-700/50 backdrop-blur-sm mb-8 shadow-lg">
                            <div class="w-2 h-2 bg-green-500 rounded-full mr-3 animate-pulse"></div>
                            <span class="text-sm font-medium text-slate-700 dark:text-slate-300">Live Learning Platform</span>
                        </div>
                        
                        <h1 class="text-5xl lg:text-7xl font-bold mb-6 tracking-tight">
                            <span class="block text-slate-900 dark:text-white">Master</span>
                            <span class="block bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                                Design Patterns
                            </span>
                        </h1>
                        
                        <p class="text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed max-w-lg">
                            Learn software design patterns through interactive examples, real-world scenarios, and hands-on coding exercises.
                        </p>
                        
                        <div class="flex flex-col sm:flex-row gap-4">
                            <Button
                                v-for="button in heroButtons"
                                :key="button.label"
                                :href="button.href"
                                :label="button.label"
                                :variant="button.variant"
                                :icon="button.icon"
                                size="lg"
                            />
                        </div>
                    </div>
                    
                    <!-- Right Content - Visual Elements -->
                    <div class="relative">
                        <!-- Code Block -->
                        <div class="bg-slate-900 dark:bg-slate-800 rounded-2xl p-6 shadow-2xl border border-slate-200 dark:border-slate-700">
                            <div class="flex items-center mb-4">
                                <div class="flex space-x-2">
                                    <div class="w-3 h-3 bg-red-500 rounded-full"></div>
                                    <div class="w-3 h-3 bg-yellow-500 rounded-full"></div>
                                    <div class="w-3 h-3 bg-green-500 rounded-full"></div>
                                </div>
                                <span class="ml-4 text-sm text-slate-400">PatternExample.js</span>
                            </div>
                            <div class="font-mono text-sm text-slate-300">
                                <div class="text-blue-400">class</div> <div class="text-yellow-400 inline">Singleton</div> <div class="text-blue-400">{</div>
                                <div class="ml-4 text-green-400">static</div> <div class="text-blue-400">getInstance() {</div>
                                <div class="ml-8 text-purple-400">return</div> <div class="text-cyan-400">this.instance;</div>
                                <div class="ml-4 text-blue-400">}</div>
                                <div class="text-blue-400">}</div>
                            </div>
                        </div>
                        
                        <!-- Floating Cards -->
                        <div class="absolute -top-4 -right-4 bg-white dark:bg-slate-800 rounded-xl p-4 shadow-xl border border-slate-200 dark:border-slate-700 animate-float">
                            <div class="flex items-center space-x-2">
                                <div class="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                                    <svg class="w-4 h-4 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                    </svg>
                                </div>
                                <div>
                                    <div class="text-sm font-semibold text-slate-900 dark:text-white">Interactive</div>
                                    <div class="text-xs text-slate-500 dark:text-slate-400">Live Examples</div>
                                </div>
                            </div>
                        </div>
                        
                        <div class="absolute -bottom-4 -left-4 bg-white dark:bg-slate-800 rounded-xl p-4 shadow-xl border border-slate-200 dark:border-slate-700 animate-float-delayed">
                            <div class="flex items-center space-x-2">
                                <div class="w-8 h-8 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
                                    <svg class="w-4 h-4 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                                    </svg>
                                </div>
                                <div>
                                    <div class="text-sm font-semibold text-slate-900 dark:text-white">Fast</div>
                                    <div class="text-xs text-slate-500 dark:text-slate-400">Learning</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Gamification Section -->
        <section class="py-16 bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="text-center mb-12">
                    <h2 class="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                        🏆 Level Up Your Learning
                    </h2>
                    <p class="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                        Earn achievements, unlock badges, and track your progress as you master design patterns.
                    </p>
                </div>
                
                <div class="grid md:grid-cols-3 gap-8">
                    <!-- Achievement System -->
                    <div class="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg border border-slate-200 dark:border-slate-700">
                        <div class="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center mb-4">
                            <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"></path>
                            </svg>
                        </div>
                        <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-3">Achievements</h3>
                        <p class="text-slate-600 dark:text-slate-400 mb-4">
                            Unlock badges for completing patterns, mastering concepts, and building projects.
                        </p>
                        <ul class="space-y-2 text-sm text-slate-500 dark:text-slate-500">
                            <li class="flex items-center space-x-2">
                                <div class="w-2 h-2 bg-yellow-500 rounded-full"></div>
                                <span>Pattern Master</span>
                            </li>
                            <li class="flex items-center space-x-2">
                                <div class="w-2 h-2 bg-yellow-500 rounded-full"></div>
                                <span>Code Warrior</span>
                        </li>
                            <li class="flex items-center space-x-2">
                                <div class="w-2 h-2 bg-yellow-500 rounded-full"></div>
                                <span>Architecture Expert</span>
                        </li>
                    </ul>
                    </div>

                    <!-- Progress Tracking -->
                    <div class="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg border border-slate-200 dark:border-slate-700">
                        <div class="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center mb-4">
                            <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path>
                            </svg>
                        </div>
                        <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-3">Progress Tracking</h3>
                        <p class="text-slate-600 dark:text-slate-400 mb-4">
                            Visual progress bars and completion percentages keep you motivated.
                        </p>
                        <div class="space-y-3">
                            <div>
                                <div class="flex justify-between text-sm mb-1">
                                    <span class="text-slate-600 dark:text-slate-400">Creational Patterns</span>
                                    <span class="text-slate-900 dark:text-white font-semibold">0/5</span>
                                </div>
                                <div class="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                                    <div class="bg-gradient-to-r from-green-400 to-emerald-500 h-2 rounded-full" style="width: 0%"></div>
                                </div>
                            </div>
                            <div>
                                <div class="flex justify-between text-sm mb-1">
                                    <span class="text-slate-600 dark:text-slate-400">Structural Patterns</span>
                                    <span class="text-slate-900 dark:text-white font-semibold">0/7</span>
                                </div>
                                <div class="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                                    <div class="bg-gradient-to-r from-blue-400 to-cyan-500 h-2 rounded-full" style="width: 0%"></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Leaderboard -->
                    <div class="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg border border-slate-200 dark:border-slate-700">
                        <div class="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-500 rounded-xl flex items-center justify-center mb-4">
                            <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                            </svg>
                        </div>
                        <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-3">Leaderboard</h3>
                        <p class="text-slate-600 dark:text-slate-400 mb-4">
                            Compete with other learners and see how you rank in the community.
                        </p>
                        <div class="space-y-2 text-sm">
                            <div class="flex items-center justify-between p-2 bg-slate-50 dark:bg-slate-700 rounded-lg">
                                <span class="text-slate-600 dark:text-slate-400">#1</span>
                                <span class="text-slate-900 dark:text-white font-semibold">Pattern Master</span>
                                <span class="text-yellow-500">🏆</span>
                            </div>
                            <div class="flex items-center justify-between p-2 bg-slate-50 dark:bg-slate-700 rounded-lg">
                                <span class="text-slate-600 dark:text-slate-400">#2</span>
                                <span class="text-slate-900 dark:text-white font-semibold">Code Ninja</span>
                                <span class="text-gray-400">🥈</span>
                            </div>
                            <div class="flex items-center justify-between p-2 bg-slate-50 dark:bg-slate-700 rounded-lg">
                                <span class="text-slate-600 dark:text-slate-400">#3</span>
                                <span class="text-slate-900 dark:text-white font-semibold">Architect Pro</span>
                                <span class="text-orange-500">🥉</span>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="text-center mt-12">
                    <Link
                        :href="achievements().url"
                        prefetch
                        class="inline-flex items-center space-x-2 bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white px-8 py-4 text-lg font-semibold transition-all duration-300 rounded-xl shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
                    >
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"></path>
                        </svg>
                        <span>View All Achievements</span>
                    </Link>
                </div>
            </div>
        </section>

        <!-- Pattern Categories -->
        <section class="py-24 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="text-center mb-20">
                    <h2 class="text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-6">
                        Pattern Categories
                    </h2>
                    <p class="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
                        Explore the three fundamental categories of design patterns, each solving different types of software design challenges.
                    </p>
                </div>
                
                <div class="grid lg:grid-cols-3 gap-8">
                    <!-- Creational Patterns -->
                    <div class="group relative bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                        <div class="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <div class="relative">
                            <div class="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
                                </svg>
                            </div>
                            <h3 class="text-2xl font-bold text-slate-900 dark:text-white mb-4">Creational</h3>
                            <p class="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                                Object creation mechanisms that provide flexibility and reusability in your codebase.
                            </p>
                            <ul class="space-y-3 text-sm text-slate-500 dark:text-slate-500">
                                <li class="flex items-center space-x-2">
                                    <div class="w-2 h-2 bg-blue-500 rounded-full"></div>
                                    <span>Singleton Pattern</span>
                                </li>
                                <li class="flex items-center space-x-2">
                                    <div class="w-2 h-2 bg-blue-500 rounded-full"></div>
                                    <span>Factory Method</span>
                                </li>
                                <li class="flex items-center space-x-2">
                                    <div class="w-2 h-2 bg-blue-500 rounded-full"></div>
                                    <span>Abstract Factory</span>
                                </li>
                                <li class="flex items-center space-x-2">
                                    <div class="w-2 h-2 bg-blue-500 rounded-full"></div>
                                    <span>Builder Pattern</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <!-- Structural Patterns -->
                    <div class="group relative bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                        <div class="absolute inset-0 bg-gradient-to-br from-green-500/5 to-emerald-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <div class="relative">
                            <div class="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"></path>
                                </svg>
                            </div>
                            <h3 class="text-2xl font-bold text-slate-900 dark:text-white mb-4">Structural</h3>
                            <p class="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                                Ways to compose objects and classes into larger structures while keeping them flexible.
                            </p>
                            <ul class="space-y-3 text-sm text-slate-500 dark:text-slate-500">
                                <li class="flex items-center space-x-2">
                                    <div class="w-2 h-2 bg-green-500 rounded-full"></div>
                                    <span>Adapter Pattern</span>
                                </li>
                                <li class="flex items-center space-x-2">
                                    <div class="w-2 h-2 bg-green-500 rounded-full"></div>
                                    <span>Decorator Pattern</span>
                                </li>
                                <li class="flex items-center space-x-2">
                                    <div class="w-2 h-2 bg-green-500 rounded-full"></div>
                                    <span>Facade Pattern</span>
                                </li>
                                <li class="flex items-center space-x-2">
                                    <div class="w-2 h-2 bg-green-500 rounded-full"></div>
                                    <span>Proxy Pattern</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <!-- Behavioral Patterns -->
                    <div class="group relative bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                        <div class="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <div class="relative">
                            <div class="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                                </svg>
                            </div>
                            <h3 class="text-2xl font-bold text-slate-900 dark:text-white mb-4">Behavioral</h3>
                            <p class="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                                Communication patterns and responsibility assignment between objects in your system.
                            </p>
                            <ul class="space-y-3 text-sm text-slate-500 dark:text-slate-500">
                                <li class="flex items-center space-x-2">
                                    <div class="w-2 h-2 bg-purple-500 rounded-full"></div>
                                    <span>Observer Pattern</span>
                                </li>
                                <li class="flex items-center space-x-2">
                                    <div class="w-2 h-2 bg-purple-500 rounded-full"></div>
                                    <span>Strategy Pattern</span>
                                </li>
                                <li class="flex items-center space-x-2">
                                    <div class="w-2 h-2 bg-purple-500 rounded-full"></div>
                                    <span>Command Pattern</span>
                                </li>
                                <li class="flex items-center space-x-2">
                                    <div class="w-2 h-2 bg-purple-500 rounded-full"></div>
                                    <span>State Pattern</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Features -->
        <section class="py-24">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="text-center mb-20">
                    <h2 class="text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-6">
                        Why Design Patterns Matter
                    </h2>
                    <p class="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
                        Design patterns are the foundation of clean, maintainable, and scalable software architecture.
                    </p>
                </div>
                
                <div class="grid lg:grid-cols-3 gap-8">
                    <div class="group text-center">
                        <div class="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-3xl flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                            <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                        </div>
                        <h3 class="text-2xl font-bold text-slate-900 dark:text-white mb-4">Proven Solutions</h3>
                        <p class="text-slate-600 dark:text-slate-400 leading-relaxed">
                            Solve common programming problems with tested, reliable approaches that have stood the test of time.
                        </p>
                    </div>
                    
                    <div class="group text-center">
                        <div class="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-600 rounded-3xl flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                            <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                    </svg>
                        </div>
                        <h3 class="text-2xl font-bold text-slate-900 dark:text-white mb-4">Better Code</h3>
                        <p class="text-slate-600 dark:text-slate-400 leading-relaxed">
                            Write more maintainable, flexible, and scalable applications that are easier to understand and modify.
                        </p>
                    </div>
                    
                    <div class="group text-center">
                        <div class="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-600 rounded-3xl flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                            <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                    </svg>
                        </div>
                        <h3 class="text-2xl font-bold text-slate-900 dark:text-white mb-4">Team Communication</h3>
                        <p class="text-slate-600 dark:text-slate-400 leading-relaxed">
                            Share design ideas with a common vocabulary and understanding that improves team collaboration.
                        </p>
                    </div>
                </div>
        </div>
        </section>

        <!-- CTA Section -->
        <section class="py-24 bg-gradient-to-br from-slate-900 via-blue-900 to-black relative overflow-hidden">
            <div class="absolute inset-0 bg-black/30"></div>
            <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 class="text-4xl lg:text-6xl font-bold text-white mb-6">
                    Ready to Master Design Patterns?
                </h2>
                <p class="text-xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed">
                    Join thousands of developers who are building better software through design patterns.
                </p>
                    <Link
                        :href="register()"
                        prefetch
                        class="inline-flex items-center space-x-3 bg-white hover:bg-gray-100 text-slate-900 px-8 py-4 text-lg font-semibold transition-all duration-300 rounded-xl shadow-2xl hover:shadow-3xl transform hover:-translate-y-1"
                    >
                        <span>Start Learning Today</span>
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                        </svg>
                    </Link>
                    </div>
        </section>

        </div>
    </WelcomeLayout>
</template>

<style scoped>
@keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-20px); }
}

@keyframes float-delayed {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    50% { transform: translateY(-15px) rotate(5deg); }
}

@keyframes float-slow {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    50% { transform: translateY(-10px) rotate(-3deg); }
}

.animate-float {
    animation: float 6s ease-in-out infinite;
}

.animate-float-delayed {
    animation: float-delayed 8s ease-in-out infinite;
}

.animate-float-slow {
    animation: float-slow 10s ease-in-out infinite;
}
</style>