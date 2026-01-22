import { Tabs } from 'expo-router';
import { View, Text, StyleSheet } from 'react-native';

// Custom tab icon component
function TabIcon({ name, focused, icon }) {
    return (
        <View style={styles.tabIconContainer}>
            <Text style={[styles.tabIcon, focused && styles.tabIconFocused]}>{icon}</Text>
            <Text style={[styles.tabLabel, focused && styles.tabLabelFocused]}>{name}</Text>
        </View>
    );
}

export default function TabLayout() {
    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarStyle: styles.tabBar,
                tabBarShowLabel: false,
                tabBarActiveTintColor: '#d4a537',
                tabBarInactiveTintColor: '#666666',
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Home',
                    tabBarIcon: ({ focused }) => (
                        <TabIcon name="Home" focused={focused} icon="🏠" />
                    ),
                }}
            />
            <Tabs.Screen
                name="journal"
                options={{
                    title: 'Journal',
                    tabBarIcon: ({ focused }) => (
                        <TabIcon name="Journal" focused={focused} icon="📔" />
                    ),
                }}
            />
            <Tabs.Screen
                name="vault"
                options={{
                    title: 'Vault',
                    tabBarIcon: ({ focused }) => (
                        <TabIcon name="Vault" focused={focused} icon="🗄️" />
                    ),
                }}
            />
            <Tabs.Screen
                name="hero"
                options={{
                    title: 'Hero',
                    tabBarIcon: ({ focused }) => (
                        <TabIcon name="Hero" focused={focused} icon="⚔️" />
                    ),
                }}
            />
            <Tabs.Screen
                name="settings"
                options={{
                    title: 'Settings',
                    tabBarIcon: ({ focused }) => (
                        <TabIcon name="Settings" focused={focused} icon="⚙️" />
                    ),
                }}
            />
        </Tabs>
    );
}

const styles = StyleSheet.create({
    tabBar: {
        backgroundColor: '#1a1a1a',
        borderTopColor: '#333333',
        borderTopWidth: 1,
        height: 70,
        paddingBottom: 10,
        paddingTop: 10,
    },
    tabIconContainer: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    tabIcon: {
        fontSize: 20,
        marginBottom: 4,
    },
    tabIconFocused: {
        transform: [{ scale: 1.1 }],
    },
    tabLabel: {
        fontSize: 10,
        color: '#666666',
    },
    tabLabelFocused: {
        color: '#d4a537',
        fontWeight: '600',
    },
});
