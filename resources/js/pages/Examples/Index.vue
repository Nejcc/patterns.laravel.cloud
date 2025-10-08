<script setup lang="ts">
import { Head, Link } from '@inertiajs/vue3';
import FrontendLayout from '@/layouts/FrontendLayout.vue';
</script>

<template>
    <FrontendLayout>
        <Head title="Interactive Examples" />
        
        <div class="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
            <!-- Hero Section -->
            <section class="py-24 lg:py-32">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div class="text-center mb-16">
                        <h1 class="text-4xl lg:text-6xl font-bold text-slate-900 dark:text-white mb-6">
                            Interactive Examples
                        </h1>
                        <p class="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
                            Learn design patterns through hands-on, interactive examples with real code.
                        </p>
                    </div>
                    
                    <!-- Example Categories -->
                    <div class="grid lg:grid-cols-2 gap-8">
                        <!-- Code Examples -->
                        <div class="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg border border-slate-200 dark:border-slate-700">
                            <div class="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6">
                                <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path>
                                </svg>
                            </div>
                            <h3 class="text-2xl font-bold text-slate-900 dark:text-white mb-4">Code Examples</h3>
                            <p class="text-slate-600 dark:text-slate-400 mb-6">
                                Real-world code examples in multiple programming languages.
                            </p>
                            <div class="space-y-4">
                                <div class="bg-slate-900 dark:bg-slate-700 rounded-lg p-4">
                                    <div class="flex items-center mb-2">
                                        <div class="flex space-x-2">
                                            <div class="w-3 h-3 bg-red-500 rounded-full"></div>
                                            <div class="w-3 h-3 bg-yellow-500 rounded-full"></div>
                                            <div class="w-3 h-3 bg-green-500 rounded-full"></div>
                                        </div>
                                        <span class="ml-4 text-sm text-slate-400">Singleton.js</span>
                                    </div>
                                    <div class="font-mono text-sm text-slate-300">
                                        <div class="text-blue-400">class</div> <div class="text-yellow-400 inline">Singleton</div> <div class="text-blue-400">{</div>
                                        <div class="ml-4 text-green-400">static</div> <div class="text-blue-400">getInstance() {</div>
                                        <div class="ml-8 text-purple-400">return</div> <div class="text-cyan-400">this.instance;</div>
                                        <div class="ml-4 text-blue-400">}</div>
                                        <div class="text-blue-400">}</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Interactive Demos -->
                        <div class="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg border border-slate-200 dark:border-slate-700">
                            <div class="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mb-6">
                                <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path>
                                </svg>
                            </div>
                            <h3 class="text-2xl font-bold text-slate-900 dark:text-white mb-4">Interactive Demos</h3>
                            <p class="text-slate-600 dark:text-slate-400 mb-6">
                                Step-by-step interactive demonstrations of pattern behavior.
                            </p>
                            <div class="space-y-4">
                                <div class="border border-slate-200 dark:border-slate-600 rounded-lg p-4">
                                    <h4 class="font-semibold text-slate-900 dark:text-white mb-2">Observer Pattern Demo</h4>
                                    <p class="text-sm text-slate-600 dark:text-slate-400 mb-3">Watch how observers react to state changes</p>
                                    <button class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm transition-colors">
                                        Start Demo
                                    </button>
                                </div>
                                <div class="border border-slate-200 dark:border-slate-600 rounded-lg p-4">
                                    <h4 class="font-semibold text-slate-900 dark:text-white mb-2">Factory Pattern Demo</h4>
                                    <p class="text-sm text-slate-600 dark:text-slate-400 mb-3">Create different objects using factory methods</p>
                                    <button class="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm transition-colors">
                                        Start Demo
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    </FrontendLayout>
</template>
