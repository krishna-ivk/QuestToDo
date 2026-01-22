import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Sample vault data
const recentItems = [
    { id: 1, title: 'Project Alpha', subtitle: 'Last opened 15 days', type: 'chest', icon: '📦' },
    { id: 2, title: 'Daily Quest Log', items: ['Buy groceries', 'Review contracts', 'Update map'], type: 'scroll', icon: '📜', hasNotification: true },
    { id: 3, title: 'Personal Lore', subtitle: '', type: 'chest', icon: '📚' },
    { id: 4, title: 'Magic System Ideas', subtitle: 'Mana flows, elemental constraints...', type: 'note', icon: '💡', tags: ['Rare', 'Draft'] },
];

const filterTabs = [
    { id: 'all', label: 'All', icon: '📋' },
    { id: 'chests', label: 'Chests', icon: '📦' },
    { id: 'scrolls', label: 'Scrolls', icon: '📜' },
    { id: 'rare', label: 'Rare', icon: '💎' },
];

function FilterTab({ tab, selected, onPress }) {
    return (
        <TouchableOpacity
            style={[styles.filterTab, selected && styles.filterTabSelected]}
            onPress={onPress}
        >
            <Text style={styles.filterIcon}>{tab.icon}</Text>
            <Text style={[styles.filterLabel, selected && styles.filterLabelSelected]}>{tab.label}</Text>
        </TouchableOpacity>
    );
}

function VaultCard({ item }) {
    return (
        <TouchableOpacity style={styles.vaultCard}>
            <View style={styles.vaultCardIcon}>
                <Text style={styles.cardEmoji}>{item.icon}</Text>
                {item.hasNotification && <View style={styles.notificationDot} />}
            </View>
            <Text style={styles.vaultCardTitle}>{item.title}</Text>
            {item.subtitle && <Text style={styles.vaultCardSubtitle}>{item.subtitle}</Text>}
            {item.items && (
                <View style={styles.itemsList}>
                    {item.items.map((listItem, idx) => (
                        <View key={idx} style={styles.listItem}>
                            <Text style={styles.listItemBullet}>○</Text>
                            <Text style={styles.listItemText}>{listItem}</Text>
                        </View>
                    ))}
                </View>
            )}
            {item.tags && (
                <View style={styles.tagsRow}>
                    {item.tags.map((tag, idx) => (
                        <View key={idx} style={styles.tag}>
                            <Text style={styles.tagText}>{tag}</Text>
                        </View>
                    ))}
                </View>
            )}
        </TouchableOpacity>
    );
}

export default function VaultScreen() {
    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                {/* Header */}
                <View style={styles.header}>
                    <View>
                        <Text style={styles.title}>THE VAULT</Text>
                        <Text style={styles.subtitle}>ARCHIVE LEVEL 3</Text>
                    </View>
                    <TouchableOpacity style={styles.sortButton}>
                        <Text style={styles.sortIcon}>⊞</Text>
                    </TouchableOpacity>
                </View>

                {/* Search Bar */}
                <View style={styles.searchContainer}>
                    <Text style={styles.searchIcon}>🔍</Text>
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Consult the archives..."
                        placeholderTextColor="#666666"
                    />
                    <TouchableOpacity style={styles.filterButton}>
                        <Text style={styles.filterButtonIcon}>⚙️</Text>
                    </TouchableOpacity>
                </View>

                {/* Filter Tabs */}
                <View style={styles.filterTabsRow}>
                    {filterTabs.map((tab, idx) => (
                        <FilterTab
                            key={tab.id}
                            tab={tab}
                            selected={idx === 0}
                            onPress={() => { }}
                        />
                    ))}
                </View>

                {/* Recent Discoveries */}
                <Text style={styles.sectionTitle}>RECENT DISCOVERIES</Text>
                <View style={styles.cardsGrid}>
                    {recentItems.map((item) => (
                        <VaultCard key={item.id} item={item} />
                    ))}
                </View>
            </ScrollView>

            {/* Floating Action Button */}
            <TouchableOpacity style={styles.fab}>
                <Text style={styles.fabIcon}>✏️</Text>
            </TouchableOpacity>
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
        paddingBottom: 80,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#ffffff',
        letterSpacing: 2,
    },
    subtitle: {
        fontSize: 12,
        color: '#666666',
        letterSpacing: 2,
        marginTop: 4,
    },
    sortButton: {
        padding: 8,
    },
    sortIcon: {
        fontSize: 20,
        color: '#888888',
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1a1a1a',
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 12,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#333333',
    },
    searchIcon: {
        fontSize: 16,
        marginRight: 12,
    },
    searchInput: {
        flex: 1,
        color: '#ffffff',
        fontSize: 14,
    },
    filterButton: {
        padding: 4,
    },
    filterButtonIcon: {
        fontSize: 16,
    },
    filterTabsRow: {
        flexDirection: 'row',
        marginBottom: 24,
    },
    filterTab: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 20,
        marginRight: 8,
        backgroundColor: '#1a1a1a',
    },
    filterTabSelected: {
        backgroundColor: '#d4a537',
    },
    filterIcon: {
        fontSize: 14,
        marginRight: 6,
    },
    filterLabel: {
        fontSize: 12,
        color: '#888888',
    },
    filterLabelSelected: {
        color: '#0a0a0a',
        fontWeight: '600',
    },
    sectionTitle: {
        fontSize: 12,
        color: '#888888',
        letterSpacing: 2,
        marginBottom: 16,
    },
    cardsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginHorizontal: -6,
    },
    vaultCard: {
        width: '48%',
        backgroundColor: '#1a1a1a',
        borderRadius: 12,
        padding: 16,
        margin: '1%',
        borderWidth: 1,
        borderColor: '#333333',
        minHeight: 100,
    },
    vaultCardIcon: {
        width: 32,
        height: 32,
        marginBottom: 12,
        position: 'relative',
    },
    cardEmoji: {
        fontSize: 24,
    },
    notificationDot: {
        position: 'absolute',
        top: -4,
        right: -4,
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: '#ef4444',
    },
    vaultCardTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: '#ffffff',
        marginBottom: 4,
    },
    vaultCardSubtitle: {
        fontSize: 11,
        color: '#888888',
    },
    itemsList: {
        marginTop: 8,
    },
    listItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4,
    },
    listItemBullet: {
        fontSize: 10,
        color: '#666666',
        marginRight: 6,
    },
    listItemText: {
        fontSize: 11,
        color: '#888888',
    },
    tagsRow: {
        flexDirection: 'row',
        marginTop: 8,
    },
    tag: {
        backgroundColor: '#252525',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 4,
        marginRight: 6,
    },
    tagText: {
        fontSize: 10,
        color: '#d4a537',
    },
    fab: {
        position: 'absolute',
        bottom: 90,
        alignSelf: 'center',
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: '#d4a537',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#d4a537',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
    },
    fabIcon: {
        fontSize: 24,
    },
});
