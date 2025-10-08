import { computed } from 'vue';
import { index as patterns } from '@/routes/patterns';
import { index as examples } from '@/routes/examples';
import { index as learn } from '@/routes/learn';
import { index as about } from '@/routes/about';
import { index as achievements } from '@/routes/achievements';
import { dashboard, login, register } from '@/routes';
import { useAppStore } from '@/stores/useAppStore';

export const useNavigation = () => {
    const appStore = useAppStore();
    
    const navigationItems = computed(() => [
        { href: patterns().url, label: 'Patterns', variant: 'default' as const },
        { href: examples().url, label: 'Examples', variant: 'default' as const },
        { href: learn().url, label: 'Learn', variant: 'default' as const },
        { href: achievements().url, label: 'Achievements', variant: 'achievement' as const, icon: 'achievement' },
        { href: about().url, label: 'About', variant: 'default' as const }
    ]);

    const authButtons = computed(() => [
        { href: login().url, label: 'Sign in', variant: 'default' as const },
        { href: register().url, label: 'Get started', variant: 'primary' as const }
    ]);

    const dashboardButton = computed(() => ({
        href: dashboard().url,
        label: 'Dashboard',
        variant: 'default' as const
    }));

    const heroButtons = computed(() => [
        { href: register().url, label: 'Start Learning', variant: 'primary' as const, icon: 'arrow-right' },
        { href: achievements().url, label: 'View Achievements', variant: 'secondary' as const, icon: 'achievement' }
    ]);

    const ctaButton = computed(() => ({
        href: register().url,
        label: 'Start Learning Today',
        variant: 'cta' as const,
        icon: 'arrow-right'
    }));

    const achievementButton = computed(() => ({
        href: achievements().url,
        label: 'View All Achievements',
        variant: 'achievement' as const,
        icon: 'achievement'
    }));

    return {
        navigationItems,
        authButtons,
        dashboardButton,
        heroButtons,
        ctaButton,
        achievementButton
    };
};
