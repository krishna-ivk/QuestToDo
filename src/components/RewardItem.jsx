import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export function RewardItem({ icon, value, label, color = '#d4a537' }) {
    return (
        <View style={[styles.card, { borderLeftColor: color }]}>
            <View style={[styles.iconContainer, { backgroundColor: `${color}20` }]}>
                <Text style={styles.icon}>{icon}</Text>
            </View>
            <View style={styles.content}>
                <Text style={styles.value}>{value}</Text>
                <Text style={styles.label}>{label}</Text>
            </View>
        </View>
    );
}

// Compact inline reward badge
export function RewardBadge({ icon, value, color = '#d4a537' }) {
    return (
        <View style={[styles.badge, { backgroundColor: `${color}20`, borderColor: color }]}>
            <Text style={styles.badgeIcon}>{icon}</Text>
            <Text style={[styles.badgeValue, { color }]}>{value}</Text>
        </View>
    );
}

// Animated reward card for completion screens
export function RewardCardAnimated({ icon, value, label, color = '#d4a537', delay = 0 }) {
    return (
        <View style={[styles.animatedCard, { borderLeftColor: color }]}>
            <View style={[styles.iconContainer, { backgroundColor: `${color}20` }]}>
                <Text style={styles.icon}>{icon}</Text>
            </View>
            <View style={styles.content}>
                <Text style={styles.animatedValue}>{value}</Text>
                <Text style={styles.animatedLabel}>{label}</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1a1a1a',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        borderLeftWidth: 4,
    },
    iconContainer: {
        width: 44,
        height: 44,
        borderRadius: 22,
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
    value: {
        fontSize: 16,
        fontWeight: '600',
        color: '#ffffff',
        marginBottom: 2,
    },
    label: {
        fontSize: 12,
        color: '#888888',
    },
    badge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 16,
        borderWidth: 1,
    },
    badgeIcon: {
        fontSize: 14,
        marginRight: 6,
    },
    badgeValue: {
        fontSize: 12,
        fontWeight: '600',
    },
    animatedCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1a1a1a',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        borderLeftWidth: 4,
    },
    animatedValue: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#ffffff',
        marginBottom: 2,
    },
    animatedLabel: {
        fontSize: 13,
        color: '#888888',
    },
});
