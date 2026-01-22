import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Sample hero data
const heroData = {
    name: 'Scribe of the Void',
    title: 'KNOWLEDGE KEEPER',
    level: 12,
    currentXp: 1296,
    maxXp: 2000,
    nextTitle: 'Blade of Archives',
    stats: {
        intelligence: 42,
        willpower: 18,
        wisdom: 105,
    },
    equipment: [
        { id: 1, name: 'Cape of Focus', type: 'EPIC ARTIFACT', icon: '🧥', equipped: true },
        { id: 2, name: 'Quill of Infinite Thought', type: 'LEGENDARY', icon: '🖋️', equipped: true },
        { id: 3, name: 'empty', type: '', icon: '', equipped: false },
        { id: 4, name: 'empty', type: '', icon: '', equipped: false },
    ],
};

function StatCard({ icon, value, label }) {
    return (
        <View style={styles.statCard}>
            <Text style={styles.statIcon}>{icon}</Text>
            <Text style={styles.statValue}>{value}</Text>
            <Text style={styles.statLabel}>{label}</Text>
        </View>
    );
}

function EquipmentSlot({ item }) {
    if (!item.equipped) {
        return (
            <TouchableOpacity style={styles.equipmentSlotEmpty}>
                <Text style={styles.emptySlotIcon}>+</Text>
            </TouchableOpacity>
        );
    }

    return (
        <TouchableOpacity style={styles.equipmentSlot}>
            <Text style={styles.equipmentIcon}>{item.icon}</Text>
            <Text style={styles.equipmentName}>{item.name}</Text>
            <Text style={styles.equipmentType}>{item.type}</Text>
        </TouchableOpacity>
    );
}

export default function HeroStatusScreen() {
    const xpProgress = (heroData.currentXp / heroData.maxXp) * 100;

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity style={styles.backButton}>
                        <Text style={styles.backIcon}>←</Text>
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Hero Status</Text>
                    <TouchableOpacity style={styles.shareButton}>
                        <Text style={styles.shareIcon}>⤴</Text>
                    </TouchableOpacity>
                </View>

                {/* Avatar Section */}
                <View style={styles.avatarSection}>
                    <View style={styles.avatarContainer}>
                        <View style={styles.avatarGlow} />
                        <Text style={styles.avatarEmoji}>🧙</Text>
                    </View>
                    <Text style={styles.heroName}>{heroData.name}</Text>
                    <Text style={styles.heroTitle}>{heroData.title}</Text>
                </View>

                {/* Stats Row */}
                <View style={styles.statsRow}>
                    <StatCard icon="📖" value={heroData.stats.intelligence} label="INTELLIGENCE" />
                    <StatCard icon="⚔️" value={heroData.stats.willpower} label="WILLPOWER" />
                    <StatCard icon="✨" value={heroData.stats.wisdom} label="WISDOM" />
                </View>

                {/* Level Progress */}
                <View style={styles.levelSection}>
                    <Text style={styles.levelText}>Level {heroData.level}</Text>
                    <View style={styles.xpInfo}>
                        <Text style={styles.xpCurrent}>{heroData.currentXp}</Text>
                        <Text style={styles.xpMax}> / {heroData.maxXp} XP</Text>
                    </View>
                    <View style={styles.progressBarContainer}>
                        <View style={[styles.progressBarFill, { width: `${xpProgress}%` }]} />
                    </View>
                    <Text style={styles.nextTitle}>Next Level: {heroData.nextTitle}</Text>
                </View>

                {/* Equipment Section */}
                <View style={styles.equipmentSection}>
                    <View style={styles.equipmentHeader}>
                        <Text style={styles.equipmentSectionIcon}>⚔️</Text>
                        <Text style={styles.equipmentTitle}>Equipment</Text>
                        <TouchableOpacity>
                            <Text style={styles.viewAllLink}>View All</Text>
                        </TouchableOpacity>
                    </View>
                    <View style={styles.equipmentGrid}>
                        {heroData.equipment.map((item) => (
                            <EquipmentSlot key={item.id} item={item} />
                        ))}
                    </View>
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
    headerTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#ffffff',
    },
    shareButton: {
        padding: 8,
    },
    shareIcon: {
        fontSize: 20,
        color: '#ffffff',
    },
    avatarSection: {
        alignItems: 'center',
        marginBottom: 32,
    },
    avatarContainer: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: '#1a1a1a',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 16,
        position: 'relative',
    },
    avatarGlow: {
        position: 'absolute',
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: '#d4a537',
        opacity: 0.2,
    },
    avatarEmoji: {
        fontSize: 48,
    },
    heroName: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#ffffff',
        marginBottom: 4,
    },
    heroTitle: {
        fontSize: 12,
        color: '#d4a537',
        letterSpacing: 2,
    },
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 24,
    },
    statCard: {
        flex: 1,
        backgroundColor: '#1a1a1a',
        borderRadius: 12,
        padding: 16,
        alignItems: 'center',
        marginHorizontal: 4,
        borderWidth: 1,
        borderColor: '#333333',
    },
    statIcon: {
        fontSize: 20,
        marginBottom: 8,
    },
    statValue: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#ffffff',
        marginBottom: 4,
    },
    statLabel: {
        fontSize: 8,
        color: '#888888',
        letterSpacing: 1,
    },
    levelSection: {
        backgroundColor: '#1a1a1a',
        borderRadius: 16,
        padding: 20,
        marginBottom: 24,
        borderWidth: 1,
        borderColor: '#333333',
    },
    levelText: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#d4a537',
        marginBottom: 8,
    },
    xpInfo: {
        flexDirection: 'row',
        alignItems: 'baseline',
        marginBottom: 12,
    },
    xpCurrent: {
        fontSize: 16,
        fontWeight: '600',
        color: '#ffffff',
    },
    xpMax: {
        fontSize: 14,
        color: '#666666',
    },
    progressBarContainer: {
        height: 8,
        backgroundColor: '#333333',
        borderRadius: 4,
        overflow: 'hidden',
        marginBottom: 12,
    },
    progressBarFill: {
        height: '100%',
        backgroundColor: '#d4a537',
        borderRadius: 4,
    },
    nextTitle: {
        fontSize: 12,
        color: '#888888',
    },
    equipmentSection: {
        marginBottom: 24,
    },
    equipmentHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
    },
    equipmentSectionIcon: {
        fontSize: 16,
        marginRight: 8,
    },
    equipmentTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#ffffff',
        flex: 1,
    },
    viewAllLink: {
        fontSize: 12,
        color: '#d4a537',
    },
    equipmentGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginHorizontal: -6,
    },
    equipmentSlot: {
        width: '48%',
        backgroundColor: '#1a1a1a',
        borderRadius: 12,
        padding: 16,
        margin: '1%',
        borderWidth: 1,
        borderColor: '#333333',
    },
    equipmentSlotEmpty: {
        width: '48%',
        backgroundColor: '#141414',
        borderRadius: 12,
        padding: 16,
        margin: '1%',
        borderWidth: 1,
        borderColor: '#252525',
        borderStyle: 'dashed',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 80,
    },
    emptySlotIcon: {
        fontSize: 24,
        color: '#333333',
    },
    equipmentIcon: {
        fontSize: 24,
        marginBottom: 8,
    },
    equipmentName: {
        fontSize: 14,
        fontWeight: '600',
        color: '#ffffff',
        marginBottom: 4,
    },
    equipmentType: {
        fontSize: 10,
        color: '#d4a537',
        letterSpacing: 1,
    },
});
