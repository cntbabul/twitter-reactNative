import { fetchUsers } from '@/services/users';
import { useAuthStore } from '@/stores/useAuthStore';
import { Ionicons } from '@expo/vector-icons';
import { useQuery } from '@tanstack/react-query';
import React, { useState } from 'react';
import { ActivityIndicator, FlatList, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function FriendsScreen() {
    const user = useAuthStore((state) => state.user);
    const { data: users, isLoading } = useQuery({
        queryKey: ['users'],
        queryFn: () => fetchUsers(user?.id || ''),
        enabled: !!user,
    });

    const [followedUsers, setFollowedUsers] = useState<Set<string>>(new Set());

    const toggleFollow = (userId: string) => {
        setFollowedUsers((prev) => {
            const newSet = new Set(prev);
            if (newSet.has(userId)) {
                newSet.delete(userId);
            } else {
                newSet.add(userId);
            }
            return newSet;
        });
    };

    if (isLoading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#FE2C55" />
            </View>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Ionicons name="person-add-outline" size={24} color="white" />
                <Text style={styles.headerTitle}>Find Friends</Text>
                <Ionicons name="scan-outline" size={24} color="white" />
            </View>
            <FlatList
                data={users}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => {
                    const isFollowing = followedUsers.has(item.id);
                    return (
                        <View style={styles.userItem}>
                            <View style={styles.avatarContainer}>
                                <Text style={styles.avatarText}>{item.username.charAt(0).toUpperCase()}</Text>
                            </View>
                            <View style={styles.userInfo}>
                                <Text style={styles.username}>{item.username}</Text>
                                <Text style={styles.subText}>Suggested for you</Text>
                            </View>
                            <TouchableOpacity
                                style={[
                                    styles.followButton,
                                    isFollowing && styles.followingButton
                                ]}
                                onPress={() => toggleFollow(item.id)}
                            >
                                <Text style={[
                                    styles.followButtonText,
                                    isFollowing && styles.followingButtonText
                                ]}>
                                    {isFollowing ? 'Following' : 'Follow'}
                                </Text>
                            </TouchableOpacity>
                        </View>
                    );
                }}
                contentContainerStyle={styles.listContent}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'black',
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'black',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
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
        padding: 10,
    },
    userItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 15,
        paddingHorizontal: 10,
    },
    avatarContainer: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: '#333',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    avatarText: {
        color: 'white',
        fontSize: 20,
        fontWeight: 'bold',
    },
    userInfo: {
        flex: 1,
    },
    username: {
        color: 'white',
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 2,
    },
    subText: {
        color: 'gray',
        fontSize: 13,
    },
    followButton: {
        backgroundColor: '#FE2C55',
        paddingHorizontal: 20,
        paddingVertical: 8,
        borderRadius: 4,
        minWidth: 100,
        alignItems: 'center',
    },
    followingButton: {
        backgroundColor: '#333',
        borderWidth: 1,
        borderColor: '#444',
    },
    followButtonText: {
        color: 'white',
        fontWeight: '600',
        fontSize: 14,
    },
    followingButtonText: {
        color: 'white',
    },
});