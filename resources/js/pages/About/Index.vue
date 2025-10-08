<script setup lang="ts">
import { Head, Link } from '@inertiajs/vue3';
import FrontendLayout from '@/layouts/FrontendLayout.vue';
</script>

<template>
    <FrontendLayout>
        <Head title="About Design Patterns" />
        
        <div class="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
            <!-- Hero Section -->
            <section class="py-24 lg:py-32">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div class="text-center mb-16">
                        <h1 class="text-4xl lg:text-6xl font-bold text-slate-900 dark:text-white mb-6">
                            About Design Patterns
                        </h1>
                        <p class="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
                            Learn about the history, importance, and impact of design patterns in software development.
                        </p>
                    </div>
                    
                    <!-- Content Sections -->
                    <div class="grid lg:grid-cols-2 gap-12">
                        <!-- What are Design Patterns -->
                        <div class="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg border border-slate-200 dark:border-slate-700">
                            <div class="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6">
                                <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
                                </svg>
                            </div>
                            <h3 class="text-2xl font-bold text-slate-900 dark:text-white mb-4">What are Design Patterns?</h3>
                            <p class="text-slate-600 dark:text-slate-400 mb-6">
                                Design patterns are reusable solutions to commonly occurring problems in software design. They represent best practices evolved over time and provide a common vocabulary for developers.
                            </p>
                            <ul class="space-y-3">
                                <li class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-blue-500 rounded-full"></div>
                                    <span class="text-slate-700 dark:text-slate-300">Proven solutions to common problems</span>
                                </li>
                                <li class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-blue-500 rounded-full"></div>
                                    <span class="text-slate-700 dark:text-slate-300">Best practices from experienced developers</span>
                                </li>
                                <li class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-blue-500 rounded-full"></div>
                                    <span class="text-slate-700 dark:text-slate-300">Common vocabulary for team communication</span>
                                </li>
                            </ul>
                        </div>

                        <!-- Why Learn Design Patterns -->
                        <div class="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg border border-slate-200 dark:border-slate-700">
                            <div class="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mb-6">
                                <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                                </svg>
                            </div>
                            <h3 class="text-2xl font-bold text-slate-900 dark:text-white mb-4">Why Learn Design Patterns?</h3>
                            <p class="text-slate-600 dark:text-slate-400 mb-6">
                                Understanding design patterns helps you write better, more maintainable code and communicate more effectively with other developers.
                            </p>
                            <ul class="space-y-3">
                                <li class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-green-500 rounded-full"></div>
                                    <span class="text-slate-700 dark:text-slate-300">Write more maintainable code</span>
                                </li>
                                <li class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-green-500 rounded-full"></div>
                                    <span class="text-slate-700 dark:text-slate-300">Solve problems more efficiently</span>
                                </li>
                                <li class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-green-500 rounded-full"></div>
                                    <span class="text-slate-700 dark:text-slate-300">Improve team collaboration</span>
                                </li>
                            </ul>
                        </div>

                        <!-- History -->
                        <div class="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg border border-slate-200 dark:border-slate-700">
                            <div class="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center mb-6">
                                <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                </svg>
                            </div>
                            <h3 class="text-2xl font-bold text-slate-900 dark:text-white mb-4">History</h3>
                            <p class="text-slate-600 dark:text-slate-400 mb-6">
                                Design patterns were first formalized in the book "Design Patterns: Elements of Reusable Object-Oriented Software" by the Gang of Four in 1994.
                            </p>
                            <div class="space-y-4">
                                <div class="border-l-4 border-purple-500 pl-4">
                                    <h4 class="font-semibold text-slate-900 dark:text-white">1994</h4>
                                    <p class="text-sm text-slate-600 dark:text-slate-400">Gang of Four publishes seminal book</p>
                                </div>
                                <div class="border-l-4 border-purple-500 pl-4">
                                    <h4 class="font-semibold text-slate-900 dark:text-white">2000s</h4>
                                    <p class="text-sm text-slate-600 dark:text-slate-400">Patterns gain widespread adoption</p>
                                </div>
                                <div class="border-l-4 border-purple-500 pl-4">
                                    <h4 class="font-semibold text-slate-900 dark:text-white">Today</h4>
                                    <p class="text-sm text-slate-600 dark:text-slate-400">Essential knowledge for developers</p>
                                </div>
                            </div>
                        </div>

                        <!-- Categories -->
                        <div class="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg border border-slate-200 dark:border-slate-700">
                            <div class="w-16 h-16 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-2xl flex items-center justify-center mb-6">
                                <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
                                </svg>
                            </div>
                            <h3 class="text-2xl font-bold text-slate-900 dark:text-white mb-4">Pattern Categories</h3>
                            <p class="text-slate-600 dark:text-slate-400 mb-6">
                                Design patterns are organized into three main categories based on their purpose and scope.
                            </p>
                            <div class="space-y-4">
                                <div class="flex items-center space-x-3">
                                    <div class="w-3 h-3 bg-blue-500 rounded-full"></div>
                                    <span class="text-slate-700 dark:text-slate-300 font-medium">Creational</span>
                                    <span class="text-sm text-slate-500 dark:text-slate-500">Object creation</span>
                                </div>
                                <div class="flex items-center space-x-3">
                                    <div class="w-3 h-3 bg-green-500 rounded-full"></div>
                                    <span class="text-slate-700 dark:text-slate-300 font-medium">Structural</span>
                                    <span class="text-sm text-slate-500 dark:text-slate-500">Object composition</span>
                                </div>
                                <div class="flex items-center space-x-3">
                                    <div class="w-3 h-3 bg-purple-500 rounded-full"></div>
                                    <span class="text-slate-700 dark:text-slate-300 font-medium">Behavioral</span>
                                    <span class="text-sm text-slate-500 dark:text-slate-500">Object interaction</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    </FrontendLayout>
</template>
