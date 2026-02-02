import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { FlatList, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// Mock data for notifications
const NOTIFICATIONS = [
    {
        id: '1',
        type: 'new_follower',
        user: { username: 'john_doe', avatarColor: '#FF5733' },
        content: 'started following you',
        time: '2m',
    },
    {
        id: '2',
        type: 'like',
        user: { username: 'jane_smith', avatarColor: '#33C1FF' },
        content: 'liked your video',
        time: '1h',
        thumbnail: true
    },
    {
        id: '3',
        type: 'comment',
        user: { username: 'cool_guy', avatarColor: '#58D68D' },
        content: 'commented: "Awesome content!"',
        time: '3h',
        thumbnail: true
    },
    {
        id: '4',
        type: 'system',
        title: 'System Notification',
        content: 'Welcome to the app! Check out the latest trends.',
        time: '1d',
    },
    {
        id: '5',
        type: 'new_follower',
        user: { username: 'alex_r', avatarColor: '#AF7AC5' },
        content: 'started following you',
        time: '1d',
    },
    {
        id: '6',
        type: 'like',
        user: { username: 'sarah_m', avatarColor: '#F4D03F' },
        content: 'liked your video',
        time: '2d',
        thumbnail: true
    },
];

export default function InboxScreen() {

    const renderNotificationIcon = (type: string) => {
        switch (type) {
            case 'new_follower':
                return <View style={[styles.iconBadge, { backgroundColor: '#FE2C55' }]}><Ionicons name="person" size={12} color="white" /></View>; // TikTok Red
            case 'like':
                return <View style={[styles.iconBadge, { backgroundColor: '#e74c3c' }]}><Ionicons name="heart" size={12} color="white" /></View>;
            case 'comment':
                return <View style={[styles.iconBadge, { backgroundColor: '#3498db' }]}><Ionicons name="chatbubble-ellipses" size={12} color="white" /></View>;
            case 'system':
                return <View style={[styles.iconBadge, { backgroundColor: '#000', borderWidth: 1, borderColor: '#333' }]}><Text style={{ color: 'white', fontWeight: 'bold' }}>TK</Text></View>;
            default:
                return null;
        }
    }

    const renderItem = ({ item }: { item: any }) => (
        <TouchableOpacity style={styles.itemContainer}>
            <View style={styles.avatarContainer}>
                {item.type === 'system' ? (
                    <View style={[styles.avatar, { backgroundColor: '#333' }]}>
                        <Ionicons name="notifications" size={24} color="white" />
                    </View>
                ) : (
                    <View style={[styles.avatar, { backgroundColor: item.user.avatarColor }]}>
                        <Text style={styles.avatarText}>{item.user.username.charAt(0).toUpperCase()}</Text>
                    </View>
                )}
                {/* Small badge overlay */}
                <View style={styles.badgeOverlay}>
                    {renderNotificationIcon(item.type)}
                </View>
            </View>

            <View style={styles.textContainer}>
                {item.type === 'system' ? (
                    <Text style={styles.username}>{item.title}</Text>
                ) : (
                    <Text style={styles.username}>{item.user.username}</Text>
                )}
                <Text style={styles.content} numberOfLines={1}>
                    {item.content}
                    <Text style={styles.time}>  {item.time}</Text>
                </Text>
            </View>

            {item.thumbnail && (
                <View style={styles.thumbnailPlaceholder} />
            )}
            {item.type === 'new_follower' && (
                <TouchableOpacity style={styles.followButton}>
                    <Text style={styles.followButtonText}>Follow back</Text>
                </TouchableOpacity>
            )}
            {item.type === 'system' && (
                <Ionicons name="chevron-forward" size={20} color="gray" />
            )}

        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <View style={{ width: 24 }} />
                <Text style={styles.headerTitle}>Inbox</Text>
                <TouchableOpacity>
                    <Ionicons name="create-outline" size={24} color="white" />
                </TouchableOpacity>
            </View>

            <FlatList
                data={NOTIFICATIONS}
                keyExtractor={(item) => item.id}
                renderItem={renderItem}
                contentContainerStyle={styles.listContent}
                ListHeaderComponent={() => (
                    <Text style={styles.sectionHeader}>New Activities</Text>
                )}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'black',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 15,
        paddingVertical: 15,
        borderBottomWidth: 0.5,
        borderBottomColor: '#333',
    },
    headerTitle: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
    listContent: {
        paddingBottom: 20,
    },
    sectionHeader: {
        color: 'gray',
        paddingHorizontal: 15,
        paddingVertical: 10,
        fontSize: 14,
        fontWeight: '600',
    },
    itemContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 10,
        paddingHorizontal: 15,
    },
    avatarContainer: {
        position: 'relative',
        marginRight: 12,
    },
    avatar: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
    badgeOverlay: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        // backgroundColor: 'black', // outline effect
        // borderRadius: 10,
        // padding: 2,
    },
    iconBadge: {
        width: 18,
        height: 18,
        borderRadius: 9,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: 'black'
    },
    textContainer: {
        flex: 1,
        justifyContent: 'center',
    },
    username: {
        color: 'white',
        fontSize: 15,
        fontWeight: 'bold',
        marginBottom: 2,
    },
    content: {
        color: '#ccc', // Lighter gray for content
        fontSize: 13,
    },
    time: {
        color: 'gray',
    },
    thumbnailPlaceholder: {
        width: 40,
        height: 50,
        backgroundColor: '#333',
        borderRadius: 4,
        marginLeft: 10,
    },
    followButton: {
        backgroundColor: '#FE2C55',
        paddingHorizontal: 16,
        paddingVertical: 6,
        borderRadius: 4,
        marginLeft: 10,
    },
    followButtonText: {
        color: 'white',
        fontSize: 13,
        fontWeight: '600'
    }
});
