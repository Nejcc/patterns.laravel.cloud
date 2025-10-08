<script setup lang="ts">
import { Head, Link } from '@inertiajs/vue3';
import FrontendLayout from '@/layouts/FrontendLayout.vue';
</script>

<template>
    <FrontendLayout>
        <Head title="Learning Path" />
        
        <div class="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
            <!-- Hero Section -->
            <section class="py-24 lg:py-32">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div class="text-center mb-16">
                        <h1 class="text-4xl lg:text-6xl font-bold text-slate-900 dark:text-white mb-6">
                            Learning Path
                        </h1>
                        <p class="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
                            Follow a structured learning path from beginner to expert in design patterns.
                        </p>
                    </div>
                    
                    <!-- Learning Levels -->
                    <div class="grid lg:grid-cols-3 gap-8">
                        <!-- Beginner -->
                        <div class="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg border border-slate-200 dark:border-slate-700">
                            <div class="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mb-6">
                                <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                                </svg>
                            </div>
                            <h3 class="text-2xl font-bold text-slate-900 dark:text-white mb-4">Beginner</h3>
                            <p class="text-slate-600 dark:text-slate-400 mb-6">
                                Start with the fundamentals and basic patterns.
                            </p>
                            <ul class="space-y-3 mb-6">
                                <li class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-green-500 rounded-full"></div>
                                    <span class="text-slate-700 dark:text-slate-300">Introduction to Patterns</span>
                                </li>
                                <li class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-green-500 rounded-full"></div>
                                    <span class="text-slate-700 dark:text-slate-300">Singleton Pattern</span>
                                </li>
                                <li class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-green-500 rounded-full"></div>
                                    <span class="text-slate-700 dark:text-slate-300">Factory Pattern</span>
                                </li>
                                <li class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-green-500 rounded-full"></div>
                                    <span class="text-slate-700 dark:text-slate-300">Observer Pattern</span>
                                </li>
                            </ul>
                            <button class="w-full bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
                                Start Learning
                            </button>
                        </div>

                        <!-- Intermediate -->
                        <div class="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg border border-slate-200 dark:border-slate-700">
                            <div class="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6">
                                <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                                </svg>
                            </div>
                            <h3 class="text-2xl font-bold text-slate-900 dark:text-white mb-4">Intermediate</h3>
                            <p class="text-slate-600 dark:text-slate-400 mb-6">
                                Dive deeper into complex patterns and their relationships.
                            </p>
                            <ul class="space-y-3 mb-6">
                                <li class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-blue-500 rounded-full"></div>
                                    <span class="text-slate-700 dark:text-slate-300">Abstract Factory</span>
                                </li>
                                <li class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-blue-500 rounded-full"></div>
                                    <span class="text-slate-700 dark:text-slate-300">Builder Pattern</span>
                                </li>
                                <li class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-blue-500 rounded-full"></div>
                                    <span class="text-slate-700 dark:text-slate-300">Adapter Pattern</span>
                                </li>
                                <li class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-blue-500 rounded-full"></div>
                                    <span class="text-slate-700 dark:text-slate-300">Strategy Pattern</span>
                                </li>
                            </ul>
                            <button class="w-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
                                Continue Learning
                            </button>
                        </div>

                        <!-- Advanced -->
                        <div class="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg border border-slate-200 dark:border-slate-700">
                            <div class="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center mb-6">
                                <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"></path>
                                </svg>
                            </div>
                            <h3 class="text-2xl font-bold text-slate-900 dark:text-white mb-4">Advanced</h3>
                            <p class="text-slate-600 dark:text-slate-400 mb-6">
                                Master complex patterns and architectural decisions.
                            </p>
                            <ul class="space-y-3 mb-6">
                                <li class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-purple-500 rounded-full"></div>
                                    <span class="text-slate-700 dark:text-slate-300">Command Pattern</span>
                                </li>
                                <li class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-purple-500 rounded-full"></div>
                                    <span class="text-slate-700 dark:text-slate-300">State Pattern</span>
                                </li>
                                <li class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-purple-500 rounded-full"></div>
                                    <span class="text-slate-700 dark:text-slate-300">Decorator Pattern</span>
                                </li>
                                <li class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-purple-500 rounded-full"></div>
                                    <span class="text-slate-700 dark:text-slate-300">Proxy Pattern</span>
                                </li>
                            </ul>
                            <button class="w-full bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
                                Master Level
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    </FrontendLayout>
</template>
