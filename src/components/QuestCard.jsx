import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { ProgressBar } from './ProgressBar';

export function QuestCard({
    title,
    description,
    icon,
    stat,
    statPoints,
    progress,
    target,
    completed,
    onPress,
}) {
    const progressPercent = target > 0 ? (progress / target) * 100 : 0;
    const progressColor = completed ? '#4ade80' : '#d4a537';

    return (
        <TouchableOpacity
            style={[styles.card, completed && styles.cardCompleted]}
            onPress={onPress}
            activeOpacity={0.7}
        >
            <View style={styles.iconContainer}>
                <Text style={styles.icon}>{icon}</Text>
            </View>

            <View style={styles.content}>
                <View style={styles.header}>
                    <Text style={styles.title}>{title}</Text>
                    {stat && (
                        <Text style={styles.stat}>
                            {stat.toUpperCase()} +{statPoints}
                        </Text>
                    )}
                </View>

                <Text style={styles.description}>{description}</Text>

                <View style={styles.progressRow}>
                    <View style={styles.progressBarWrapper}>
                        <ProgressBar progress={progressPercent} color={progressColor} />
                    </View>
                    <Text style={[styles.progressText, completed && styles.progressTextCompleted]}>
                        {completed ? 'DONE' : `${Math.round(progressPercent)}%`}
                    </Text>
                </View>
            </View>
        </TouchableOpacity>
    );
}

// Compact variant for lists
export function QuestCardCompact({ title, icon, progress, completed, onPress }) {
    return (
        <TouchableOpacity
            style={[styles.compactCard, completed && styles.compactCardCompleted]}
            onPress={onPress}
        >
            <Text style={styles.compactIcon}>{icon}</Text>
            <Text style={[styles.compactTitle, completed && styles.compactTitleCompleted]}>
                {title}
            </Text>
            {completed && <Text style={styles.checkmark}>✓</Text>}
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#1a1a1a',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        flexDirection: 'row',
        borderWidth: 1,
        borderColor: '#333333',
    },
    cardCompleted: {
        opacity: 0.7,
        borderColor: '#4ade80',
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#252525',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 16,
    },
    icon: {
        fontSize: 24,
    },
    content: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 4,
    },
    title: {
        fontSize: 16,
        fontWeight: '600',
        color: '#ffffff',
    },
    stat: {
        fontSize: 11,
        color: '#d4a537',
        fontWeight: '600',
    },
    description: {
        fontSize: 12,
        color: '#888888',
        marginBottom: 8,
    },
    progressRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    progressBarWrapper: {
        flex: 1,
    },
    progressText: {
        fontSize: 12,
        color: '#666666',
        marginLeft: 12,
        minWidth: 40,
    },
    progressTextCompleted: {
        color: '#4ade80',
        fontWeight: '600',
    },
    compactCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1a1a1a',
        borderRadius: 8,
        padding: 12,
        marginBottom: 8,
    },
    compactCardCompleted: {
        opacity: 0.6,
    },
    compactIcon: {
        fontSize: 18,
        marginRight: 12,
    },
    compactTitle: {
        flex: 1,
        fontSize: 14,
        color: '#ffffff',
    },
    compactTitleCompleted: {
        textDecorationLine: 'line-through',
        color: '#888888',
    },
    checkmark: {
        fontSize: 16,
        color: '#4ade80',
    },
});
