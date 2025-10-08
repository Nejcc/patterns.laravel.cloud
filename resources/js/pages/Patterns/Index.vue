<script setup lang="ts">
import { Head, Link } from '@inertiajs/vue3';
import FrontendLayout from '@/layouts/FrontendLayout.vue';
</script>

<template>
    <FrontendLayout>
        <Head title="Design Patterns" />
        
        <div class="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
            <!-- Hero Section -->
            <section class="py-24 lg:py-32">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div class="text-center mb-16">
                        <h1 class="text-4xl lg:text-6xl font-bold text-slate-900 dark:text-white mb-6">
                            Design Patterns
                        </h1>
                        <p class="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
                            Master the fundamental design patterns that form the backbone of modern software architecture.
                        </p>
                    </div>
                    
                    <!-- Pattern Categories -->
                    <div class="grid lg:grid-cols-3 gap-8">
                        <!-- Creational Patterns -->
                        <div class="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg border border-slate-200 dark:border-slate-700">
                            <div class="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6">
                                <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
                                </svg>
                            </div>
                            <h3 class="text-2xl font-bold text-slate-900 dark:text-white mb-4">Creational Patterns</h3>
                            <p class="text-slate-600 dark:text-slate-400 mb-6">
                                Object creation mechanisms that provide flexibility and reusability.
                            </p>
                            <ul class="space-y-3">
                                <li class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-blue-500 rounded-full"></div>
                                    <span class="text-slate-700 dark:text-slate-300">Singleton Pattern</span>
                                </li>
                                <li class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-blue-500 rounded-full"></div>
                                    <span class="text-slate-700 dark:text-slate-300">Factory Method</span>
                                </li>
                                <li class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-blue-500 rounded-full"></div>
                                    <span class="text-slate-700 dark:text-slate-300">Abstract Factory</span>
                                </li>
                                <li class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-blue-500 rounded-full"></div>
                                    <span class="text-slate-700 dark:text-slate-300">Builder Pattern</span>
                                </li>
                            </ul>
                        </div>

                        <!-- Structural Patterns -->
                        <div class="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg border border-slate-200 dark:border-slate-700">
                            <div class="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mb-6">
                                <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"></path>
                                </svg>
                            </div>
                            <h3 class="text-2xl font-bold text-slate-900 dark:text-white mb-4">Structural Patterns</h3>
                            <p class="text-slate-600 dark:text-slate-400 mb-6">
                                Ways to compose objects and classes into larger structures.
                            </p>
                            <ul class="space-y-3">
                                <li class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-green-500 rounded-full"></div>
                                    <span class="text-slate-700 dark:text-slate-300">Adapter Pattern</span>
                                </li>
                                <li class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-green-500 rounded-full"></div>
                                    <span class="text-slate-700 dark:text-slate-300">Decorator Pattern</span>
                                </li>
                                <li class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-green-500 rounded-full"></div>
                                    <span class="text-slate-700 dark:text-slate-300">Facade Pattern</span>
                                </li>
                                <li class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-green-500 rounded-full"></div>
                                    <span class="text-slate-700 dark:text-slate-300">Proxy Pattern</span>
                                </li>
                            </ul>
                        </div>

                        <!-- Behavioral Patterns -->
                        <div class="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg border border-slate-200 dark:border-slate-700">
                            <div class="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center mb-6">
                                <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                                </svg>
                            </div>
                            <h3 class="text-2xl font-bold text-slate-900 dark:text-white mb-4">Behavioral Patterns</h3>
                            <p class="text-slate-600 dark:text-slate-400 mb-6">
                                Communication patterns and responsibility assignment between objects.
                            </p>
                            <ul class="space-y-3">
                                <li class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-purple-500 rounded-full"></div>
                                    <span class="text-slate-700 dark:text-slate-300">Observer Pattern</span>
                                </li>
                                <li class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-purple-500 rounded-full"></div>
                                    <span class="text-slate-700 dark:text-slate-300">Strategy Pattern</span>
                                </li>
                                <li class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-purple-500 rounded-full"></div>
                                    <span class="text-slate-700 dark:text-slate-300">Command Pattern</span>
                                </li>
                                <li class="flex items-center space-x-3">
                                    <div class="w-2 h-2 bg-purple-500 rounded-full"></div>
                                    <span class="text-slate-700 dark:text-slate-300">State Pattern</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    </FrontendLayout>
</template>
