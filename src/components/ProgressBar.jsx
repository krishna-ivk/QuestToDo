import React from 'react';
import { View, StyleSheet, Animated } from 'react-native';

export function ProgressBar({
    progress,
    color = '#d4a537',
    backgroundColor = '#333333',
    height = 8,
    borderRadius = 4,
    animated = false,
}) {
    const clampedProgress = Math.min(100, Math.max(0, progress));

    return (
        <View style={[
            styles.container,
            { height, borderRadius, backgroundColor }
        ]}>
            <View
                style={[
                    styles.fill,
                    {
                        width: `${clampedProgress}%`,
                        backgroundColor: color,
                        borderRadius,
                    }
                ]}
            />
        </View>
    );
}

// Segmented progress bar variant
export function SegmentedProgressBar({
    segments = 5,
    filledSegments = 0,
    color = '#d4a537',
    backgroundColor = '#333333',
    height = 8,
}) {
    return (
        <View style={styles.segmentedContainer}>
            {Array.from({ length: segments }).map((_, index) => (
                <View
                    key={index}
                    style={[
                        styles.segment,
                        {
                            height,
                            backgroundColor: index < filledSegments ? color : backgroundColor,
                        },
                    ]}
                />
            ))}
        </View>
    );
}

// Health bar variant (for boss fights)
export function HealthBar({
    current,
    max,
    showLabel = true,
    color = '#ef4444',
}) {
    const percentage = (current / max) * 100;

    return (
        <View style={styles.healthContainer}>
            <ProgressBar progress={percentage} color={color} height={12} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        overflow: 'hidden',
        width: '100%',
    },
    fill: {
        height: '100%',
    },
    segmentedContainer: {
        flexDirection: 'row',
        gap: 4,
    },
    segment: {
        flex: 1,
        borderRadius: 2,
    },
    healthContainer: {
        width: '100%',
    },
});
