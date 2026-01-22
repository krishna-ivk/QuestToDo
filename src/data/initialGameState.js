// Initial game state for QuestDo
export const initialGameState = {
    // Hero information
    hero: {
        name: 'Scribe of the Void',
        title: 'KNOWLEDGE KEEPER',
        level: 12,
        currentXp: 1296,
        maxXp: 2000,
        nextTitle: 'Blade of Archives',
        avatar: '🧙',
        stats: {
            intelligence: 42,
            willpower: 18,
            wisdom: 105,
            fitness: 25,
            vitality: 30,
        },
    },

    // Equipment inventory
    equipment: [
        { id: 1, name: 'Cape of Focus', type: 'EPIC ARTIFACT', icon: '🧥', equipped: true, slot: 'back' },
        { id: 2, name: 'Quill of Infinite Thought', type: 'LEGENDARY', icon: '🖋️', equipped: true, slot: 'hand' },
    ],

    // Daily bounties/habits
    dailyBounties: [
        {
            id: 1,
            name: 'Fitness Training',
            description: 'Complete basic calisthenics routine',
            stat: 'fitness',
            statPoints: 3,
            progress: 0,
            target: 100,
            icon: '🏋️',
            completed: false,
        },
        {
            id: 2,
            name: 'Arcane Studies',
            description: 'Read 10 pages of non-fiction',
            stat: 'intelligence',
            statPoints: 3,
            progress: 0,
            target: 10,
            icon: '📚',
            completed: false,
        },
        {
            id: 3,
            name: 'Flexibility Arts',
            description: 'Morning yoga flow sequence',
            stat: 'wisdom',
            statPoints: 1,
            progress: 0,
            target: 1,
            icon: '🧘',
            completed: false,
        },
        {
            id: 4,
            name: 'Vitality Check',
            description: 'Drink 2L of water & take vitamins',
            stat: 'vitality',
            statPoints: 1,
            progress: 0,
            target: 2,
            icon: '💧',
            completed: false,
        },
    ],

    // Active projects/quests
    projects: [
        {
            id: 1,
            name: 'THESIS DRAGON',
            category: 'THE GREAT WORK',
            bossHealth: 78,
            bossMaxHealth: 100,
            active: true,
            tasks: [
                { id: 1, name: 'Draft Chapter 4', category: 'Research', status: 'in-progress', icon: '📝' },
                { id: 2, name: 'Analyze Data Set', category: 'Critical Research', status: 'blocked', icon: '🔬' },
                { id: 3, name: 'Email Supervisor', category: 'Updates', status: 'done', icon: '✉️' },
            ],
        },
    ],

    // Vault items (notes, documents)
    vaultItems: [
        { id: 1, title: 'Project Alpha', subtitle: 'Last opened 15 days', type: 'chest', icon: '📦' },
        { id: 2, title: 'Daily Quest Log', items: ['Buy groceries', 'Review contracts', 'Update map'], type: 'scroll', icon: '📜', hasNotification: true },
        { id: 3, title: 'Personal Lore', subtitle: '', type: 'chest', icon: '📚' },
        { id: 4, title: 'Magic System Ideas', subtitle: 'Mana flows, elemental constraints...', type: 'note', icon: '💡', tags: ['Rare', 'Draft'] },
    ],

    // Daily progress tracking
    dailyProgress: {
        date: new Date().toISOString().split('T')[0],
        xpEarned: 850,
        xpTarget: 1200,
        streak: 7,
    },

    // Settings
    settings: {
        notifications: true,
        soundEffects: true,
        darkMode: true,
    },
};

// XP required for each level
export const XP_PER_LEVEL = 2000;

// Stat icons mapping
export const STAT_ICONS = {
    intelligence: '📖',
    willpower: '⚔️',
    wisdom: '✨',
    fitness: '💪',
    vitality: '❤️',
};

// Title progression
export const TITLES = [
    { level: 1, title: 'Novice Adventurer' },
    { level: 5, title: 'Apprentice Scholar' },
    { level: 10, title: 'Knowledge Keeper' },
    { level: 15, title: 'Blade of Archives' },
    { level: 20, title: 'Master of Realms' },
    { level: 25, title: 'Legendary Champion' },
];
