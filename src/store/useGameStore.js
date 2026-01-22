import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { initialGameState, XP_PER_LEVEL, TITLES } from '../data/initialGameState';

export const useGameStore = create(
    persist(
        (set, get) => ({
            // Initial state
            ...initialGameState,

            // ============ HERO ACTIONS ============

            // Add XP and handle level up
            addXp: (amount) => set((state) => {
                let newXp = state.hero.currentXp + amount;
                let newLevel = state.hero.level;
                let newMaxXp = state.hero.maxXp;
                let newTitle = state.hero.title;

                // Check for level up
                while (newXp >= newMaxXp) {
                    newXp -= newMaxXp;
                    newLevel += 1;
                    newMaxXp = XP_PER_LEVEL + (newLevel * 100); // Slightly increase XP needed per level

                    // Update title if applicable
                    const titleEntry = TITLES.find(t => t.level === newLevel);
                    if (titleEntry) {
                        newTitle = titleEntry.title;
                    }
                }

                return {
                    hero: {
                        ...state.hero,
                        currentXp: newXp,
                        level: newLevel,
                        maxXp: newMaxXp,
                        title: newTitle,
                    },
                };
            }),

            // Increase a stat
            increaseStat: (statName, amount) => set((state) => ({
                hero: {
                    ...state.hero,
                    stats: {
                        ...state.hero.stats,
                        [statName]: (state.hero.stats[statName] || 0) + amount,
                    },
                },
            })),

            // Update hero name
            updateHeroName: (name) => set((state) => ({
                hero: { ...state.hero, name },
            })),

            // ============ BOUNTY ACTIONS ============

            // Update bounty progress
            updateBountyProgress: (bountyId, progress) => set((state) => ({
                dailyBounties: state.dailyBounties.map((bounty) => {
                    if (bounty.id === bountyId) {
                        const newProgress = Math.min(progress, bounty.target);
                        const completed = newProgress >= bounty.target;
                        return { ...bounty, progress: newProgress, completed };
                    }
                    return bounty;
                }),
            })),

            // Complete a bounty and claim rewards
            completeBounty: (bountyId) => {
                const state = get();
                const bounty = state.dailyBounties.find(b => b.id === bountyId);

                if (bounty && !bounty.completed) {
                    // Mark as complete
                    set((state) => ({
                        dailyBounties: state.dailyBounties.map((b) =>
                            b.id === bountyId ? { ...b, completed: true, progress: b.target } : b
                        ),
                    }));

                    // Award XP and stats
                    get().addXp(50);
                    get().increaseStat(bounty.stat, bounty.statPoints);

                    // Update daily progress
                    set((state) => ({
                        dailyProgress: {
                            ...state.dailyProgress,
                            xpEarned: state.dailyProgress.xpEarned + 50,
                        },
                    }));
                }
            },

            // Reset daily bounties (for new day)
            resetDailyBounties: () => set((state) => ({
                dailyBounties: state.dailyBounties.map((bounty) => ({
                    ...bounty,
                    progress: 0,
                    completed: false,
                })),
                dailyProgress: {
                    ...state.dailyProgress,
                    date: new Date().toISOString().split('T')[0],
                    xpEarned: 0,
                },
            })),

            // ============ PROJECT/QUEST ACTIONS ============

            // Update task status
            updateTaskStatus: (projectId, taskId, status) => set((state) => ({
                projects: state.projects.map((project) => {
                    if (project.id === projectId) {
                        const updatedTasks = project.tasks.map((task) =>
                            task.id === taskId ? { ...task, status } : task
                        );

                        // Calculate boss damage when task is completed
                        let bossHealth = project.bossHealth;
                        if (status === 'done') {
                            bossHealth = Math.max(0, bossHealth - 10);
                        }

                        return { ...project, tasks: updatedTasks, bossHealth };
                    }
                    return project;
                }),
            })),

            // Add new task to project
            addTask: (projectId, task) => set((state) => ({
                projects: state.projects.map((project) => {
                    if (project.id === projectId) {
                        return {
                            ...project,
                            tasks: [...project.tasks, { ...task, id: Date.now() }],
                        };
                    }
                    return project;
                }),
            })),

            // Complete a project (defeat the boss)
            completeProject: (projectId) => set((state) => ({
                projects: state.projects.map((project) => {
                    if (project.id === projectId) {
                        return { ...project, bossHealth: 0, active: false };
                    }
                    return project;
                }),
            })),

            // ============ VAULT ACTIONS ============

            // Add item to vault
            addVaultItem: (item) => set((state) => ({
                vaultItems: [...state.vaultItems, { ...item, id: Date.now() }],
            })),

            // Remove item from vault
            removeVaultItem: (itemId) => set((state) => ({
                vaultItems: state.vaultItems.filter((item) => item.id !== itemId),
            })),

            // ============ EQUIPMENT ACTIONS ============

            // Equip item
            equipItem: (itemId) => set((state) => ({
                equipment: state.equipment.map((item) =>
                    item.id === itemId ? { ...item, equipped: true } : item
                ),
            })),

            // Unequip item
            unequipItem: (itemId) => set((state) => ({
                equipment: state.equipment.map((item) =>
                    item.id === itemId ? { ...item, equipped: false } : item
                ),
            })),

            // ============ SETTINGS ACTIONS ============

            // Update settings
            updateSettings: (key, value) => set((state) => ({
                settings: { ...state.settings, [key]: value },
            })),

            // ============ RESET ============

            // Reset entire game (for debugging or new game)
            resetGame: () => set(initialGameState),
        }),
        {
            name: 'questdo-game-storage',
            storage: createJSONStorage(() => AsyncStorage),
        }
    )
);
