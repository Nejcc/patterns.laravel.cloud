<script setup lang="ts">
import { computed } from 'vue';
import { Link } from '@inertiajs/vue3';

interface Props {
    href?: string;
    label: string;
    variant?: 'primary' | 'secondary' | 'achievement' | 'cta';
    size?: 'sm' | 'md' | 'lg';
    icon?: string;
    external?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
    variant: 'primary',
    size: 'md',
    external: false
});

const sizeClasses = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base", 
    lg: "px-8 py-4 text-lg"
};

const variantClasses = {
    primary: "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold transition-all duration-300 rounded-xl shadow-xl hover:shadow-2xl transform hover:-translate-y-1",
    secondary: "border-2 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:border-yellow-500 dark:hover:border-yellow-400 hover:text-yellow-600 dark:hover:text-yellow-400 font-semibold transition-all duration-300 rounded-xl hover:bg-yellow-50 dark:hover:bg-yellow-900/20",
    achievement: "bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white font-semibold transition-all duration-300 rounded-xl shadow-xl hover:shadow-2xl transform hover:-translate-y-1",
    cta: "bg-white hover:bg-gray-100 text-slate-900 font-semibold transition-all duration-300 rounded-xl shadow-2xl hover:shadow-3xl transform hover:-translate-y-1"
};

const classes = computed(() => `${sizeClasses[props.size]} ${variantClasses[props.variant]}`);

const component = computed(() => props.external ? 'a' : Link);
</script>

<template>
    <component 
        :is="component" 
        :href="href" 
        :target="external ? '_blank' : undefined"
        :rel="external ? 'noopener noreferrer' : undefined"
        prefetch
        :class="classes"
    >
        <span class="flex items-center space-x-2">
            <svg v-if="icon" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path v-if="icon === 'arrow-right'" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                <path v-if="icon === 'achievement'" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"></path>
            </svg>
            <span>{{ label }}</span>
            <svg v-if="icon === 'arrow-right'" class="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
            </svg>
        </span>
    </component>
</template>
