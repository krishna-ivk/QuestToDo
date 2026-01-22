import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';

function SettingRow({ icon, title, subtitle, hasToggle, toggleValue, onToggle, hasChevron }) {
    return (
        <TouchableOpacity style={styles.settingRow}>
            <View style={styles.settingIcon}>
                <Text style={styles.settingEmoji}>{icon}</Text>
            </View>
            <View style={styles.settingContent}>
                <Text style={styles.settingTitle}>{title}</Text>
                {subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
            </View>
            {hasToggle && (
                <Switch
                    value={toggleValue}
                    onValueChange={onToggle}
                    trackColor={{ false: '#333333', true: '#d4a537' }}
                    thumbColor={'#ffffff'}
                />
            )}
            {hasChevron && <Text style={styles.chevron}>›</Text>}
        </TouchableOpacity>
    );
}

export default function SettingsScreen() {
    const [notifications, setNotifications] = useState(true);
    const [soundEffects, setSoundEffects] = useState(true);
    const [darkMode, setDarkMode] = useState(true);

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                {/* Header */}
                <Text style={styles.title}>Settings</Text>

                {/* Account Section */}
                <Text style={styles.sectionTitle}>ACCOUNT</Text>
                <View style={styles.section}>
                    <SettingRow icon="👤" title="Profile" subtitle="Edit your hero details" hasChevron />
                    <SettingRow icon="🔐" title="Security" subtitle="Password & authentication" hasChevron />
                    <SettingRow icon="☁️" title="Cloud Sync" subtitle="Sync across devices" hasChevron />
                </View>

                {/* Preferences Section */}
                <Text style={styles.sectionTitle}>PREFERENCES</Text>
                <View style={styles.section}>
                    <SettingRow
                        icon="🔔"
                        title="Notifications"
                        hasToggle
                        toggleValue={notifications}
                        onToggle={setNotifications}
                    />
                    <SettingRow
                        icon="🔊"
                        title="Sound Effects"
                        hasToggle
                        toggleValue={soundEffects}
                        onToggle={setSoundEffects}
                    />
                    <SettingRow
                        icon="🌙"
                        title="Dark Mode"
                        hasToggle
                        toggleValue={darkMode}
                        onToggle={setDarkMode}
                    />
                </View>

                {/* Game Section */}
                <Text style={styles.sectionTitle}>GAME</Text>
                <View style={styles.section}>
                    <SettingRow icon="📊" title="Statistics" subtitle="View your progress" hasChevron />
                    <SettingRow icon="🏆" title="Achievements" subtitle="12/50 unlocked" hasChevron />
                    <SettingRow icon="🎨" title="Themes" subtitle="Customize appearance" hasChevron />
                </View>

                {/* Support Section */}
                <Text style={styles.sectionTitle}>SUPPORT</Text>
                <View style={styles.section}>
                    <SettingRow icon="❓" title="Help & FAQ" hasChevron />
                    <SettingRow icon="💬" title="Feedback" hasChevron />
                    <SettingRow icon="📜" title="Terms of Service" hasChevron />
                    <SettingRow icon="🛡️" title="Privacy Policy" hasChevron />
                </View>

                {/* Version Info */}
                <View style={styles.versionContainer}>
                    <Text style={styles.versionText}>QuestDo v1.0.0</Text>
                    <Text style={styles.copyrightText}>© 2026 QuestDo</Text>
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
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#ffffff',
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 12,
        color: '#888888',
        letterSpacing: 2,
        marginBottom: 12,
        marginTop: 8,
    },
    section: {
        backgroundColor: '#1a1a1a',
        borderRadius: 16,
        marginBottom: 16,
        overflow: 'hidden',
    },
    settingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#252525',
    },
    settingIcon: {
        width: 36,
        height: 36,
        borderRadius: 8,
        backgroundColor: '#252525',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    settingEmoji: {
        fontSize: 18,
    },
    settingContent: {
        flex: 1,
    },
    settingTitle: {
        fontSize: 16,
        color: '#ffffff',
        fontWeight: '500',
    },
    settingSubtitle: {
        fontSize: 12,
        color: '#888888',
        marginTop: 2,
    },
    chevron: {
        fontSize: 24,
        color: '#888888',
    },
    versionContainer: {
        alignItems: 'center',
        marginTop: 24,
        marginBottom: 40,
    },
    versionText: {
        fontSize: 14,
        color: '#666666',
    },
    copyrightText: {
        fontSize: 12,
        color: '#444444',
        marginTop: 4,
    },
});
