import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

// Sample project data
const activeProject = {
    name: 'THESIS DRAGON',
    category: 'THE GREAT WORK',
    bossHealth: 78,
    bossMaxHealth: 100,
    tasks: [
        { id: 1, name: 'Draft Chapter 4', category: 'Research', status: 'in-progress', icon: '📝' },
        { id: 2, name: 'Analyze Data Set', category: 'Critical Research', status: 'blocked', icon: '🔬' },
        { id: 3, name: 'Email Supervisor', category: 'Updates', status: 'done', icon: '✉️' },
    ],
};

function TaskItem({ task }) {
    const getStatusStyle = () => {
        switch (task.status) {
            case 'done': return styles.taskDone;
            case 'blocked': return styles.taskBlocked;
            default: return styles.taskInProgress;
        }
    };

    const getCheckboxStyle = () => {
        switch (task.status) {
            case 'done': return styles.checkboxDone;
            case 'blocked': return styles.checkboxBlocked;
            default: return styles.checkboxDefault;
        }
    };

    return (
        <TouchableOpacity style={[styles.taskItem, getStatusStyle()]}>
            <View style={styles.taskIcon}>
                <Text style={styles.taskEmoji}>{task.icon}</Text>
            </View>
            <View style={styles.taskContent}>
                <Text style={styles.taskName}>{task.name}</Text>
                <Text style={styles.taskCategory}>{task.category}</Text>
                {task.status === 'in-progress' && (
                    <View style={styles.tagContainer}>
                        <Text style={styles.priorityTag}>Top Priority</Text>
                    </View>
                )}
                {task.status === 'blocked' && (
                    <Text style={styles.blockedText}>▸ Waiting Research</Text>
                )}
            </View>
            <View style={[styles.checkbox, getCheckboxStyle()]}>
                {task.status === 'done' && <Text style={styles.checkmark}>✓</Text>}
            </View>
        </TouchableOpacity>
    );
}

export default function JournalScreen() {
    const router = useRouter();

    const handleCompleteQuest = () => {
        router.push('/quest-complete');
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity style={styles.backButton}>
                        <Text style={styles.backIcon}>←</Text>
                    </TouchableOpacity>
                    <Text style={styles.headerSubtitle}>1 EXPLORATION EVENT</Text>
                    <TouchableOpacity style={styles.pauseButton}>
                        <Text style={styles.pauseIcon}>⏸</Text>
                    </TouchableOpacity>
                </View>

                {/* Project Title */}
                <View style={styles.projectHeader}>
                    <Text style={styles.projectCategory}>{activeProject.category}</Text>
                    <Text style={styles.projectName}>PROJECT:</Text>
                    <Text style={styles.projectTitle}>{activeProject.name}</Text>
                </View>

                {/* Boss Health Bar */}
                <View style={styles.bossHealthSection}>
                    <View style={styles.bossHealthHeader}>
                        <Text style={styles.bossHealthLabel}>BOSS HEALTH</Text>
                        <Text style={styles.bossHealthPercent}>{activeProject.bossHealth}%</Text>
                    </View>
                    <View style={styles.bossHealthBar}>
                        <View style={[styles.bossHealthFill, { width: `${activeProject.bossHealth}%` }]} />
                    </View>
                </View>

                {/* Attack Sequence */}
                <Text style={styles.sectionTitle}>ATTACK SEQUENCE</Text>
                {activeProject.tasks.map((task) => (
                    <TaskItem key={task.id} task={task} />
                ))}

                {/* Plan Next Attack Button */}
                <TouchableOpacity style={styles.planButton}>
                    <Text style={styles.planButtonText}>▸ PLAN NEXT ATTACK</Text>
                </TouchableOpacity>

                {/* Complete Quest Demo Button */}
                <TouchableOpacity style={styles.completeButton} onPress={handleCompleteQuest}>
                    <Text style={styles.completeButtonText}>🎉 Complete Quest (Demo)</Text>
                </TouchableOpacity>
            </ScrollView>

            {/* Hero Status Bar */}
            <View style={styles.heroStatusBar}>
                <View style={styles.heroAvatar}>
                    <Text style={styles.heroAvatarEmoji}>🧙</Text>
                </View>
                <View style={styles.heroInfo}>
                    <Text style={styles.heroLabel}>HERO STATUS</Text>
                    <View style={styles.heroStats}>
                        <Text style={styles.heroXp}>86/100 EN</Text>
                        <Text style={styles.heroWarning}>⚠ Deadline Approaching</Text>
                    </View>
                </View>
                <TouchableOpacity style={styles.heroCloseButton}>
                    <Text style={styles.closeIcon}>✕</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0a0a0a',
    },
    scrollContent: {
        padding: 20,
        paddingBottom: 100,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 24,
    },
    backButton: {
        padding: 8,
    },
    backIcon: {
        fontSize: 24,
        color: '#ffffff',
    },
    headerSubtitle: {
        fontSize: 12,
        color: '#888888',
        letterSpacing: 1,
    },
    pauseButton: {
        padding: 8,
    },
    pauseIcon: {
        fontSize: 20,
        color: '#ffffff',
    },
    projectHeader: {
        marginBottom: 24,
    },
    projectCategory: {
        fontSize: 10,
        color: '#ef4444',
        letterSpacing: 2,
        marginBottom: 8,
    },
    projectName: {
        fontSize: 14,
        color: '#ef4444',
        marginBottom: 4,
    },
    projectTitle: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#ffffff',
        letterSpacing: 1,
    },
    bossHealthSection: {
        marginBottom: 32,
    },
    bossHealthHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    bossHealthLabel: {
        fontSize: 12,
        color: '#888888',
        letterSpacing: 1,
    },
    bossHealthPercent: {
        fontSize: 12,
        color: '#ef4444',
        fontWeight: '600',
    },
    bossHealthBar: {
        height: 12,
        backgroundColor: '#333333',
        borderRadius: 6,
        overflow: 'hidden',
    },
    bossHealthFill: {
        height: '100%',
        backgroundColor: '#ef4444',
        borderRadius: 6,
    },
    sectionTitle: {
        fontSize: 12,
        color: '#888888',
        letterSpacing: 2,
        marginBottom: 16,
    },
    taskItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1a1a1a',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        borderWidth: 1,
    },
    taskInProgress: {
        borderColor: '#ef4444',
    },
    taskBlocked: {
        borderColor: '#ef4444',
        opacity: 0.8,
    },
    taskDone: {
        borderColor: '#333333',
        opacity: 0.6,
    },
    taskIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#252525',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    taskEmoji: {
        fontSize: 20,
    },
    taskContent: {
        flex: 1,
    },
    taskName: {
        fontSize: 16,
        fontWeight: '600',
        color: '#ffffff',
        marginBottom: 2,
    },
    taskCategory: {
        fontSize: 12,
        color: '#888888',
    },
    tagContainer: {
        flexDirection: 'row',
        marginTop: 6,
    },
    priorityTag: {
        fontSize: 10,
        color: '#ef4444',
        backgroundColor: 'rgba(239, 68, 68, 0.2)',
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 4,
    },
    blockedText: {
        fontSize: 11,
        color: '#ef4444',
        marginTop: 4,
    },
    checkbox: {
        width: 24,
        height: 24,
        borderRadius: 4,
        borderWidth: 2,
        alignItems: 'center',
        justifyContent: 'center',
    },
    checkboxDefault: {
        borderColor: '#333333',
    },
    checkboxBlocked: {
        borderColor: '#ef4444',
    },
    checkboxDone: {
        borderColor: '#4ade80',
        backgroundColor: '#4ade80',
    },
    checkmark: {
        color: '#0a0a0a',
        fontSize: 14,
        fontWeight: 'bold',
    },
    planButton: {
        backgroundColor: '#1a1a1a',
        borderRadius: 12,
        padding: 16,
        alignItems: 'center',
        marginTop: 8,
        borderWidth: 1,
        borderColor: '#333333',
    },
    planButtonText: {
        fontSize: 14,
        color: '#888888',
        letterSpacing: 1,
    },
    completeButton: {
        backgroundColor: '#d4a537',
        borderRadius: 12,
        padding: 16,
        alignItems: 'center',
        marginTop: 12,
    },
    completeButtonText: {
        fontSize: 14,
        color: '#0a0a0a',
        fontWeight: '600',
    },
    heroStatusBar: {
        position: 'absolute',
        bottom: 80,
        left: 20,
        right: 20,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1a1a1a',
        borderRadius: 12,
        padding: 12,
        borderWidth: 1,
        borderColor: '#ef4444',
    },
    heroAvatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#252525',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    heroAvatarEmoji: {
        fontSize: 20,
    },
    heroInfo: {
        flex: 1,
    },
    heroLabel: {
        fontSize: 10,
        color: '#888888',
        letterSpacing: 1,
    },
    heroStats: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 4,
    },
    heroXp: {
        fontSize: 12,
        color: '#d4a537',
        fontWeight: '600',
        marginRight: 12,
    },
    heroWarning: {
        fontSize: 10,
        color: '#ef4444',
    },
    heroCloseButton: {
        padding: 8,
    },
    closeIcon: {
        fontSize: 16,
        color: '#ef4444',
    },
});
