import { computed } from 'vue';

export const useFeatures = () => {
    const patternCategories = computed(() => [
        {
            title: 'Creational Patterns',
            description: 'Object creation mechanisms that provide flexibility and reusability.',
            icon: 'creational',
            gradient: 'bg-gradient-to-br from-blue-500 to-blue-600',
            features: ['Singleton Pattern', 'Factory Method', 'Abstract Factory', 'Builder Pattern']
        },
        {
            title: 'Structural Patterns',
            description: 'Ways to compose objects and classes into larger structures.',
            icon: 'structural',
            gradient: 'bg-gradient-to-br from-green-500 to-emerald-600',
            features: ['Adapter Pattern', 'Decorator Pattern', 'Facade Pattern', 'Proxy Pattern']
        },
        {
            title: 'Behavioral Patterns',
            description: 'Communication patterns and responsibility assignment between objects.',
            icon: 'behavioral',
            gradient: 'bg-gradient-to-br from-purple-500 to-pink-600',
            features: ['Observer Pattern', 'Strategy Pattern', 'Command Pattern', 'State Pattern']
        }
    ]);

    const learningLevels = computed(() => [
        {
            title: 'Beginner',
            description: 'Start with the fundamentals and basic patterns.',
            icon: 'learning',
            gradient: 'bg-gradient-to-br from-green-500 to-emerald-600',
            features: ['Introduction to Patterns', 'Singleton Pattern', 'Factory Pattern', 'Observer Pattern'],
            buttonText: 'Start Learning',
            buttonVariant: 'primary' as const
        },
        {
            title: 'Intermediate',
            description: 'Dive deeper into complex patterns and their relationships.',
            icon: 'learning',
            gradient: 'bg-gradient-to-br from-blue-500 to-blue-600',
            features: ['Abstract Factory', 'Builder Pattern', 'Adapter Pattern', 'Strategy Pattern'],
            buttonText: 'Continue Learning',
            buttonVariant: 'primary' as const
        },
        {
            title: 'Advanced',
            description: 'Master complex patterns and architectural decisions.',
            icon: 'learning',
            gradient: 'bg-gradient-to-br from-purple-500 to-pink-600',
            features: ['Command Pattern', 'State Pattern', 'Decorator Pattern', 'Proxy Pattern'],
            buttonText: 'Master Level',
            buttonVariant: 'primary' as const
        }
    ]);

    const exampleCategories = computed(() => [
        {
            title: 'Code Examples',
            description: 'Real-world code examples in multiple programming languages.',
            icon: 'code',
            gradient: 'bg-gradient-to-br from-blue-500 to-blue-600',
            features: ['JavaScript Examples', 'Python Examples', 'Java Examples', 'TypeScript Examples']
        },
        {
            title: 'Interactive Demos',
            description: 'Step-by-step interactive demonstrations of pattern behavior.',
            icon: 'interactive',
            gradient: 'bg-gradient-to-br from-green-500 to-emerald-600',
            features: ['Observer Pattern Demo', 'Factory Pattern Demo', 'Strategy Pattern Demo', 'Command Pattern Demo']
        }
    ]);

    return {
        patternCategories,
        learningLevels,
        exampleCategories
    };
};
