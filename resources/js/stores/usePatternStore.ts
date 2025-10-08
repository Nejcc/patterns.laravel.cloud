import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

export interface Pattern {
    id: string;
    name: string;
    category: 'creational' | 'structural' | 'behavioral';
    difficulty: 'beginner' | 'intermediate' | 'advanced';
    description: string;
    useCases: string[];
    examples: string[];
    isCompleted: boolean;
    completedAt?: string;
}

export const usePatternStore = defineStore('patterns', () => {
    // State
    const patterns = ref<Pattern[]>([
        // Creational Patterns
        {
            id: 'singleton',
            name: 'Singleton Pattern',
            category: 'creational',
            difficulty: 'beginner',
            description: 'Ensure a class has only one instance and provide global access to it.',
            useCases: ['Database connections', 'Logger instances', 'Configuration objects'],
            examples: ['Database connection pool', 'Application logger', 'Settings manager'],
            isCompleted: false
        },
        {
            id: 'factory-method',
            name: 'Factory Method',
            category: 'creational',
            difficulty: 'beginner',
            description: 'Create objects without specifying their exact classes.',
            useCases: ['Plugin systems', 'UI component creation', 'Document processors'],
            examples: ['Button factory', 'Database driver factory', 'Payment processor factory'],
            isCompleted: false
        },
        {
            id: 'abstract-factory',
            name: 'Abstract Factory',
            category: 'creational',
            difficulty: 'intermediate',
            description: 'Create families of related objects without specifying their concrete classes.',
            useCases: ['Cross-platform UI', 'Database abstraction', 'Theme systems'],
            examples: ['UI component families', 'Database adapters', 'Cross-platform APIs'],
            isCompleted: false
        },
        {
            id: 'builder',
            name: 'Builder Pattern',
            category: 'creational',
            difficulty: 'intermediate',
            description: 'Construct complex objects step by step.',
            useCases: ['Query builders', 'Configuration objects', 'Complex data structures'],
            examples: ['SQL query builder', 'Email builder', 'Configuration builder'],
            isCompleted: false
        },
        // Structural Patterns
        {
            id: 'adapter',
            name: 'Adapter Pattern',
            category: 'structural',
            difficulty: 'beginner',
            description: 'Allow incompatible interfaces to work together.',
            useCases: ['Legacy system integration', 'Third-party libraries', 'API adapters'],
            examples: ['Payment gateway adapter', 'Legacy database adapter', 'External API adapter'],
            isCompleted: false
        },
        {
            id: 'decorator',
            name: 'Decorator Pattern',
            category: 'structural',
            difficulty: 'intermediate',
            description: 'Add behavior to objects dynamically without altering their structure.',
            useCases: ['Middleware systems', 'Feature toggles', 'Caching layers'],
            examples: ['HTTP middleware', 'Caching decorator', 'Logging decorator'],
            isCompleted: false
        },
        {
            id: 'facade',
            name: 'Facade Pattern',
            category: 'structural',
            difficulty: 'beginner',
            description: 'Provide a simplified interface to a complex subsystem.',
            useCases: ['API simplification', 'Complex library wrappers', 'System integration'],
            examples: ['Database facade', 'Payment system facade', 'File system facade'],
            isCompleted: false
        },
        {
            id: 'proxy',
            name: 'Proxy Pattern',
            category: 'structural',
            difficulty: 'intermediate',
            description: 'Provide a placeholder or surrogate for another object.',
            useCases: ['Lazy loading', 'Access control', 'Caching'],
            examples: ['Image proxy', 'Database proxy', 'API proxy'],
            isCompleted: false
        },
        // Behavioral Patterns
        {
            id: 'observer',
            name: 'Observer Pattern',
            category: 'behavioral',
            difficulty: 'beginner',
            description: 'Define a one-to-many dependency between objects.',
            useCases: ['Event systems', 'Model-View updates', 'Notification systems'],
            examples: ['Event listeners', 'Model observers', 'Notification system'],
            isCompleted: false
        },
        {
            id: 'strategy',
            name: 'Strategy Pattern',
            category: 'behavioral',
            difficulty: 'beginner',
            description: 'Define a family of algorithms and make them interchangeable.',
            useCases: ['Payment processing', 'Sorting algorithms', 'Compression methods'],
            examples: ['Payment strategies', 'Sorting strategies', 'Compression strategies'],
            isCompleted: false
        },
        {
            id: 'command',
            name: 'Command Pattern',
            category: 'behavioral',
            difficulty: 'intermediate',
            description: 'Encapsulate a request as an object.',
            useCases: ['Undo/Redo systems', 'Macro recording', 'Queue systems'],
            examples: ['Text editor commands', 'Game actions', 'Queue processors'],
            isCompleted: false
        },
        {
            id: 'state',
            name: 'State Pattern',
            category: 'behavioral',
            difficulty: 'advanced',
            description: 'Allow an object to alter its behavior when its internal state changes.',
            useCases: ['Game states', 'Workflow systems', 'UI state management'],
            examples: ['Game state machine', 'Order processing', 'User interface states'],
            isCompleted: false
        }
    ]);

    const currentPattern = ref<Pattern | null>(null);
    const learningPath = ref<string[]>([]);

    // Getters
    const creationalPatterns = computed(() => 
        patterns.value.filter(p => p.category === 'creational')
    );

    const structuralPatterns = computed(() => 
        patterns.value.filter(p => p.category === 'structural')
    );

    const behavioralPatterns = computed(() => 
        patterns.value.filter(p => p.category === 'behavioral')
    );

    const completedPatterns = computed(() => 
        patterns.value.filter(p => p.isCompleted)
    );

    const progressByCategory = computed(() => ({
        creational: {
            completed: creationalPatterns.value.filter(p => p.isCompleted).length,
            total: creationalPatterns.value.length
        },
        structural: {
            completed: structuralPatterns.value.filter(p => p.isCompleted).length,
            total: structuralPatterns.value.length
        },
        behavioral: {
            completed: behavioralPatterns.value.filter(p => p.isCompleted).length,
            total: behavioralPatterns.value.length
        }
    }));

    const nextPattern = computed(() => {
        const incomplete = patterns.value.filter(p => !p.isCompleted);
        return incomplete.length > 0 ? incomplete[0] : null;
    });

    // Actions
    const setCurrentPattern = (pattern: Pattern) => {
        currentPattern.value = pattern;
    };

    const completePattern = (patternId: string) => {
        const pattern = patterns.value.find(p => p.id === patternId);
        if (pattern && !pattern.isCompleted) {
            pattern.isCompleted = true;
            pattern.completedAt = new Date().toISOString();
            learningPath.value.push(patternId);
        }
    };

    const resetPattern = (patternId: string) => {
        const pattern = patterns.value.find(p => p.id === patternId);
        if (pattern) {
            pattern.isCompleted = false;
            pattern.completedAt = undefined;
            const index = learningPath.value.indexOf(patternId);
            if (index > -1) {
                learningPath.value.splice(index, 1);
            }
        }
    };

    const resetAllPatterns = () => {
        patterns.value.forEach(pattern => {
            pattern.isCompleted = false;
            pattern.completedAt = undefined;
        });
        learningPath.value = [];
    };

    const getPatternById = (id: string) => {
        return patterns.value.find(p => p.id === id);
    };

    const getPatternsByDifficulty = (difficulty: string) => {
        return patterns.value.filter(p => p.difficulty === difficulty);
    };

    return {
        // State
        patterns,
        currentPattern,
        learningPath,
        
        // Getters
        creationalPatterns,
        structuralPatterns,
        behavioralPatterns,
        completedPatterns,
        progressByCategory,
        nextPattern,
        
        // Actions
        setCurrentPattern,
        completePattern,
        resetPattern,
        resetAllPatterns,
        getPatternById,
        getPatternsByDifficulty
    };
});
