import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Sample data for daily bounties
const activeBounties = [
    { id: 1, name: 'Fitness Training', description: 'Complete basic calisthenics routine', stat: 'STRENGTH', statPoints: '+3', progress: 45, icon: '🏋️' },
    { id: 2, name: 'Arcane Studies', description: 'Read 10 pages of non-fiction', stat: 'INT', statPoints: '+3', progress: 80, icon: '📚' },
    { id: 3, name: 'Flexibility Arts', description: 'Morning yoga flow sequence', stat: 'DEX', statPoints: '+1', progress: 100, done: true, icon: '🧘' },
    { id: 4, name: 'Vitality Check', description: 'Drink 2L of water & take vitamins', stat: 'VIT', statPoints: '+1', progress: 30, icon: '💧' },
];

function ProgressBar({ progress, color = '#d4a537' }) {
    return (
        <View style={styles.progressBarContainer}>
            <View style={[styles.progressBarFill, { width: `${progress}%`, backgroundColor: color }]} />
        </View>
    );
}

function BountyCard({ bounty }) {
    return (
        <TouchableOpacity style={[styles.bountyCard, bounty.done && styles.bountyCardDone]}>
            <View style={styles.bountyIconContainer}>
                <Text style={styles.bountyIcon}>{bounty.icon}</Text>
            </View>
            <View style={styles.bountyContent}>
                <View style={styles.bountyHeader}>
                    <Text style={styles.bountyName}>{bounty.name}</Text>
                    <Text style={styles.bountyStat}>{bounty.stat} {bounty.statPoints}</Text>
                </View>
                <Text style={styles.bountyDescription}>{bounty.description}</Text>
                <View style={styles.bountyProgressRow}>
                    <ProgressBar progress={bounty.progress} color={bounty.done ? '#4ade80' : '#d4a537'} />
                    <Text style={styles.bountyProgressText}>{bounty.done ? 'DONE' : `${bounty.progress}%`}</Text>
                </View>
            </View>
        </TouchableOpacity>
    );
}

export default function DailyBountiesScreen() {
    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.title}>DAILY BOUNTIES</Text>
                    <Text style={styles.subtitle}>QUEST BOARD</Text>
                    <TouchableOpacity style={styles.avatarButton}>
                        <Text style={styles.avatarIcon}>👤</Text>
                    </TouchableOpacity>
                </View>

                {/* Daily Progress Card */}
                <View style={styles.progressCard}>
                    <View style={styles.progressCardHeader}>
                        <Text style={styles.progressCardTitle}>DAILY QUEST PROGRESS</Text>
                        <Text style={styles.levelText}>LEVEL 12</Text>
                    </View>
                    <View style={styles.xpRow}>
                        <Text style={styles.xpIcon}>🔒</Text>
                        <Text style={styles.xpText}>850 XP</Text>
                        <Text style={styles.xpTotal}>/ 1200 XP</Text>
                    </View>
                    <ProgressBar progress={70} />
                    <Text style={styles.nextRankText}>Streak Bonus!</Text>
                </View>

                {/* Active Contracts Section */}
                <Text style={styles.sectionTitle}>ACTIVE CONTRACTS</Text>
                {activeBounties.map((bounty) => (
                    <BountyCard key={bounty.id} bounty={bounty} />
                ))}

                {/* Inspirational Quote */}
                <View style={styles.quoteContainer}>
                    <Text style={styles.quoteText}>"The strength of the body is the soil for the...</Text>
                </View>
            </ScrollView>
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
    },
    header: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        marginBottom: 24,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#ffffff',
        letterSpacing: 1,
    },
    subtitle: {
        fontSize: 12,
        color: '#666666',
        letterSpacing: 2,
        marginTop: 4,
    },
    avatarButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#1a1a1a',
        alignItems: 'center',
        justifyContent: 'center',
    },
    avatarIcon: {
        fontSize: 20,
    },
    progressCard: {
        backgroundColor: '#1a1a1a',
        borderRadius: 16,
        padding: 20,
        marginBottom: 24,
        borderWidth: 1,
        borderColor: '#333333',
    },
    progressCardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    progressCardTitle: {
        fontSize: 12,
        color: '#888888',
        letterSpacing: 1,
    },
    levelText: {
        fontSize: 12,
        color: '#d4a537',
        fontWeight: '600',
    },
    xpRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    xpIcon: {
        fontSize: 16,
        marginRight: 8,
    },
    xpText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#d4a537',
    },
    xpTotal: {
        fontSize: 14,
        color: '#666666',
        marginLeft: 4,
    },
    nextRankText: {
        fontSize: 12,
        color: '#4ade80',
        marginTop: 8,
    },
    progressBarContainer: {
        height: 8,
        backgroundColor: '#333333',
        borderRadius: 4,
        overflow: 'hidden',
    },
    progressBarFill: {
        height: '100%',
        borderRadius: 4,
    },
    sectionTitle: {
        fontSize: 12,
        color: '#888888',
        letterSpacing: 2,
        marginBottom: 16,
    },
    bountyCard: {
        backgroundColor: '#1a1a1a',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        flexDirection: 'row',
        borderWidth: 1,
        borderColor: '#333333',
    },
    bountyCardDone: {
        opacity: 0.7,
        borderColor: '#4ade80',
    },
    bountyIconContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#252525',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 16,
    },
    bountyIcon: {
        fontSize: 24,
    },
    bountyContent: {
        flex: 1,
    },
    bountyHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 4,
    },
    bountyName: {
        fontSize: 16,
        fontWeight: '600',
        color: '#ffffff',
    },
    bountyStat: {
        fontSize: 11,
        color: '#d4a537',
        fontWeight: '600',
    },
    bountyDescription: {
        fontSize: 12,
        color: '#888888',
        marginBottom: 8,
    },
    bountyProgressRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    bountyProgressText: {
        fontSize: 12,
        color: '#666666',
        marginLeft: 12,
        minWidth: 40,
    },
    quoteContainer: {
        backgroundColor: '#1a1a1a',
        borderRadius: 12,
        padding: 16,
        marginTop: 12,
        borderWidth: 1,
        borderColor: '#d4a537',
    },
    quoteText: {
        fontSize: 14,
        color: '#d4a537',
        fontStyle: 'italic',
    },
});
