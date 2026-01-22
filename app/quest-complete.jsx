import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

// Sample rewards data
const rewards = [
    { id: 1, type: 'xp', icon: '⭐', value: '+50 XP', label: 'Character Growth', color: '#d4a537' },
    { id: 2, type: 'stat', icon: '🧠', value: '+1 Intelligence', label: 'Stat Increases', color: '#3b82f6' },
    { id: 3, type: 'item', icon: '💎', value: 'Shard of Knowledge', label: 'A fragment of ancient wisdom', color: '#a855f7' },
];

// Alternate rewards for variety demo
const alternateRewards = [
    { id: 1, type: 'stat', icon: '💪', value: '+10 Fitness', label: 'Strength Stat', color: '#ef4444' },
    { id: 2, type: 'stat', icon: '📖', value: '+1 Reading', label: 'Knowledge Stat', color: '#3b82f6' },
    { id: 3, type: 'stat', icon: '🧘', value: '+5 Yoga', label: 'Dexterity Stat', color: '#22c55e' },
    { id: 4, type: 'stat', icon: '❤️', value: '+2 Health', label: 'Vitality Stat', color: '#ec4899' },
];

function RewardCard({ reward }) {
    return (
        <View style={[styles.rewardCard, { borderLeftColor: reward.color }]}>
            <View style={[styles.rewardIconContainer, { backgroundColor: `${reward.color}20` }]}>
                <Text style={styles.rewardIcon}>{reward.icon}</Text>
            </View>
            <View style={styles.rewardContent}>
                <Text style={styles.rewardValue}>{reward.value}</Text>
                <Text style={styles.rewardLabel}>{reward.label}</Text>
            </View>
        </View>
    );
}

export default function QuestCompleteScreen() {
    const router = useRouter();

    const handleClaimRewards = () => {
        router.back();
    };

    // Randomly choose between reward sets for variety
    const displayRewards = Math.random() > 0.5 ? rewards : alternateRewards;

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                {/* Header */}
                <Text style={styles.headerText}>TASK COMPLETED</Text>
                <Text style={styles.title}>QUEST</Text>
                <Text style={styles.titleBold}>COMPLETE!</Text>

                {/* Treasure Chest */}
                <View style={styles.chestContainer}>
                    <View style={styles.chestGlow} />
                    <Text style={styles.chestEmoji}>🎁</Text>
                    <View style={styles.sparkles}>
                        <Text style={styles.sparkle}>✨</Text>
                        <Text style={[styles.sparkle, styles.sparkle2]}>✨</Text>
                        <Text style={[styles.sparkle, styles.sparkle3]}>✨</Text>
                    </View>
                </View>

                {/* Rewards List */}
                <View style={styles.rewardsList}>
                    {displayRewards.map((reward) => (
                        <RewardCard key={reward.id} reward={reward} />
                    ))}
                </View>

                {/* Claim Button */}
                <TouchableOpacity style={styles.claimButton} onPress={handleClaimRewards}>
                    <Text style={styles.claimButtonText}>CLAIM REWARDS</Text>
                    <Text style={styles.claimArrow}>→</Text>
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
    content: {
        flex: 1,
        padding: 24,
        alignItems: 'center',
        justifyContent: 'center',
    },
    headerText: {
        fontSize: 12,
        color: '#d4a537',
        letterSpacing: 3,
        marginBottom: 8,
    },
    title: {
        fontSize: 36,
        color: '#d4a537',
        fontWeight: '300',
        letterSpacing: 4,
    },
    titleBold: {
        fontSize: 42,
        color: '#d4a537',
        fontWeight: 'bold',
        letterSpacing: 2,
        marginBottom: 32,
    },
    chestContainer: {
        width: 180,
        height: 180,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 32,
        position: 'relative',
    },
    chestGlow: {
        position: 'absolute',
        width: 200,
        height: 200,
        borderRadius: 100,
        backgroundColor: '#d4a537',
        opacity: 0.2,
    },
    chestEmoji: {
        fontSize: 100,
    },
    sparkles: {
        position: 'absolute',
        width: '100%',
        height: '100%',
    },
    sparkle: {
        position: 'absolute',
        fontSize: 24,
        top: 20,
        right: 20,
    },
    sparkle2: {
        top: 40,
        left: 10,
    },
    sparkle3: {
        bottom: 30,
        right: 30,
    },
    rewardsList: {
        width: '100%',
        marginBottom: 32,
    },
    rewardCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1a1a1a',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        borderLeftWidth: 4,
    },
    rewardIconContainer: {
        width: 44,
        height: 44,
        borderRadius: 22,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 16,
    },
    rewardIcon: {
        fontSize: 24,
    },
    rewardContent: {
        flex: 1,
    },
    rewardValue: {
        fontSize: 16,
        fontWeight: '600',
        color: '#ffffff',
        marginBottom: 2,
    },
    rewardLabel: {
        fontSize: 12,
        color: '#888888',
    },
    claimButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#d4a537',
        borderRadius: 30,
        paddingVertical: 16,
        paddingHorizontal: 48,
        width: '100%',
    },
    claimButtonText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#0a0a0a',
        letterSpacing: 1,
    },
    claimArrow: {
        fontSize: 18,
        color: '#0a0a0a',
        marginLeft: 8,
    },
});
