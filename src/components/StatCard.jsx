import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { STAT_ICONS } from '../data/initialGameState';

export function StatCard({ statName, value, icon, compact = false }) {
    const displayIcon = icon || STAT_ICONS[statName] || '📊';
    const displayLabel = statName ? statName.toUpperCase() : '';

    if (compact) {
        return (
            <View style={styles.compactCard}>
                <Text style={styles.compactIcon}>{displayIcon}</Text>
                <Text style={styles.compactValue}>{value}</Text>
            </View>
        );
    }

    return (
        <View style={styles.card}>
            <Text style={styles.icon}>{displayIcon}</Text>
            <Text style={styles.value}>{value}</Text>
            <Text style={styles.label}>{displayLabel}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        flex: 1,
        backgroundColor: '#1a1a1a',
        borderRadius: 12,
        padding: 16,
        alignItems: 'center',
        marginHorizontal: 4,
        borderWidth: 1,
        borderColor: '#333333',
    },
    icon: {
        fontSize: 20,
        marginBottom: 8,
    },
    value: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#ffffff',
        marginBottom: 4,
    },
    label: {
        fontSize: 8,
        color: '#888888',
        letterSpacing: 1,
    },
    compactCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1a1a1a',
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 8,
        marginRight: 8,
    },
    compactIcon: {
        fontSize: 14,
        marginRight: 6,
    },
    compactValue: {
        fontSize: 14,
        fontWeight: '600',
        color: '#ffffff',
    },
});
