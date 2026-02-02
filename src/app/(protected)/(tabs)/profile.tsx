import { fetchPostsByUserId } from '@/services/posts';
import { useAuthStore } from '@/stores/useAuthStore';
import { Post } from '@/types/types';
import { useQuery } from '@tanstack/react-query';
import { useVideoPlayer, VideoView } from 'expo-video';
import React from 'react';
import { Alert, Dimensions, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');
const COLUMN_COUNT = 3;
const ITEM_SIZE = width / COLUMN_COUNT;

const GridItem = ({ post }: { post: Post }) => {
    const player = useVideoPlayer(post.video_url, player => {
        player.muted = true;
    });

    return (
        <View style={styles.gridItem}>
            <VideoView
                player={player}
                style={styles.thumbnail}
                contentFit="cover"
                nativeControls={false}
            />
        </View>
    );
};

export default function ProfileScreen() {
    const user = useAuthStore((state) => state.user);
    const logout = useAuthStore((state) => state.logout);
    const refreshUser = useAuthStore((state) => state.refreshUser);

    React.useEffect(() => {
        refreshUser();
    }, []);

    const { data: posts, isLoading } = useQuery({
        queryKey: ['user-posts', user?.id],
        queryFn: () => user ? fetchPostsByUserId(user.id) : Promise.resolve([]),
        enabled: !!user,
    });

    const onLogoutPressed = async () => {
        Alert.alert(
            'Logout',
            'Are you sure you want to logout?',
            [
                { text: 'Cancel', style: 'cancel' }, { text: 'Logout', onPress: logout }
            ]
        )
    }

    const renderHeader = () => (
        <View style={styles.headerContainer}>
            <View style={styles.profileInfo}>
                <View style={styles.avatarContainer}>
                    <Text style={styles.avatarText}>{user?.email?.charAt(0).toUpperCase()}</Text>
                </View>
                <View style={styles.statsContainer}>
                    <View style={styles.statItem}>
                        <Text style={styles.statNumber}>{posts?.length || 0}</Text>
                        <Text style={styles.statLabel}>Posts</Text>
                    </View>
                    <View style={styles.statItem}>
                        <Text style={styles.statNumber}>1.2M</Text>
                        <Text style={styles.statLabel}>Followers</Text>
                    </View>
                    <View style={styles.statItem}>
                        <Text style={styles.statNumber}>250</Text>
                        <Text style={styles.statLabel}>Following</Text>
                    </View>
                </View>
            </View>

            <View style={styles.bioContainer}>
                <Text style={styles.username}>{user?.username || 'Username'}</Text>
                <Text style={styles.bioText}>{user?.bio || 'No bio yet'}</Text>
            </View>

            <View style={styles.actionButtons}>
                <TouchableOpacity style={styles.editProfileButton}>
                    <Text style={styles.editProfileText}>Edit Profile</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.logoutButton} onPress={onLogoutPressed}>
                    <Text style={styles.logoutText}>Logout</Text>
                </TouchableOpacity>
            </View>

            {/* Tab Navigation Mock */}
            <View style={styles.tabContainer}>
                <View style={styles.activeTab}>
                    <Text style={styles.activeTabText}>Posts</Text>
                </View>
                <View style={styles.inactiveTab}>
                    <Text style={styles.inactiveTabText}>Likes</Text>
                </View>
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            <FlatList
                data={posts as Post[]}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => <GridItem post={item} />}
                numColumns={COLUMN_COUNT}
                ListHeaderComponent={renderHeader}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'black',
    },
    listContent: {
        paddingBottom: 20,
    },
    headerContainer: {
        padding: 15,
        marginBottom: 10,
        marginTop: 50,
    },
    profileInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 15,
    },
    avatarContainer: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#333',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#444'
    },
    avatarText: {
        color: '#fff',
        fontSize: 32,
        fontWeight: 'bold',
    },
    statsContainer: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginLeft: 20,
    },
    statItem: {
        alignItems: 'center',
    },
    statNumber: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
    statLabel: {
        color: '#aaa',
        fontSize: 12,
    },
    bioContainer: {
        marginBottom: 15,
    },
    username: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    bioText: {
        color: '#fff',
        fontSize: 14,
    },
    actionButtons: {
        flexDirection: 'row',
        gap: 10,
        marginBottom: 20,
    },
    editProfileButton: {
        flex: 1,
        backgroundColor: '#333',
        padding: 8,
        borderRadius: 5,
        alignItems: 'center',
    },
    editProfileText: {
        color: 'white',
        fontWeight: '600',
    },
    logoutButton: {
        flex: 1,
        backgroundColor: '#333',
        padding: 8,
        borderRadius: 5,
        alignItems: 'center',
    },
    logoutText: {
        color: '#FF4444',
        fontWeight: '600',
    },
    tabContainer: {
        flexDirection: 'row',
        borderBottomWidth: 1,
        borderBottomColor: '#333',
    },
    activeTab: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: 10,
        borderBottomWidth: 2,
        borderBottomColor: 'white',
    },
    inactiveTab: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: 10,
    },
    activeTabText: {
        color: 'white',
        fontWeight: 'bold',
    },
    inactiveTabText: {
        color: '#aaa',
        fontWeight: 'bold',
    },
    gridItem: {
        width: ITEM_SIZE,
        height: ITEM_SIZE,
        borderWidth: 0.5,
        borderColor: 'black',
    },
    thumbnail: {
        flex: 1,
        backgroundColor: '#222',
    }
})
