import { Ionicons } from '@expo/vector-icons';
import { Link, useFocusEffect } from 'expo-router';
import { useVideoPlayer, VideoView } from 'expo-video';
import React, { useCallback, useState } from 'react';
import { Alert, Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { createLike, deleteLike } from '../services/likes';
import { useAuthStore } from '../stores/useAuthStore';
import { Post } from '../types/types';

type VideoItemProps = {
    postItem: Post;
    isActive: boolean;
}

export default function PostListItem({ postItem, isActive }: VideoItemProps) {
    const { height } = Dimensions.get('window');
    const { nrOfComments, nrOfLikes, nrOfShares, description, user, video_url } = postItem;
    const { user: currentUser } = useAuthStore();
    const [likeCount, setLikeCount] = useState(nrOfLikes?.[0]?.count || 0);

    const player = useVideoPlayer(video_url, player => {
        player.loop = true;
    });
    useFocusEffect(
        useCallback(() => {
            if (!player) return;
            try {
                if (isActive) {
                    player.play();
                }
            } catch (error) {
                console.log(error);
            }
            return () => {
                try {
                    if (player && isActive) {
                        player.pause();
                    }
                } catch (error) {
                    console.log(error);
                }
            }

        }, [isActive, player])
    )

    const handleLike = async () => {
        if (!currentUser) {
            Alert.alert("Error", "You must be logged in to like posts.");
            return;
        }

        try {
            await createLike({ post_id: postItem.id, user_id: currentUser.id });
            setLikeCount(prev => prev + 1);
        } catch (error: any) {
            console.log("Like error:", error);
            if (error.message.includes("duplicate key") || error.code === '23505') {
                try {
                    await deleteLike({ post_id: postItem.id, user_id: currentUser.id });
                    setLikeCount(prev => Math.max(0, prev - 1));
                } catch (deleteError) {
                    console.log("Error removing like:", deleteError);
                    Alert.alert("Error", "Could not unlike post.");
                }
            } else {
                Alert.alert("Like Failed", error.message || "An unknown error occurred");
            }
        }
    }

    return (
        <View style={{ height: height, width: '100%' }}>
            <TouchableOpacity
                activeOpacity={1}
                onPress={() => {
                    player.muted = !player.muted;
                }}
                style={{ flex: 1 }}
            >
                <VideoView
                    style={{ flex: 1 }}
                    player={player}
                    contentFit='cover'
                    nativeControls={false}
                />
            </TouchableOpacity>
            <View style={styles.interactionBar}>
                <TouchableOpacity style={styles.interactionButton} onPress={handleLike} >
                    <Ionicons name='heart' size={33} color='white' />
                    <Text style={styles.interactionText}>{likeCount}</Text>
                </TouchableOpacity>
                <Link href={`/postComments/${postItem.id}`} asChild>
                    <TouchableOpacity style={styles.interactionButton} onPress={() => console.log('Comment Pressed')}>
                        <Ionicons name='chatbubble' size={30} color='white' />
                        <Text style={styles.interactionText}>{nrOfComments?.[0]?.count || 0}</Text>
                    </TouchableOpacity>
                </Link>
                <TouchableOpacity style={styles.interactionButton} onPress={() => console.log('Share Pressed')} >
                    <Ionicons name='arrow-redo' size={33} color='white' />
                    <Text style={styles.interactionText}>{nrOfShares?.[0]?.count || 0}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.avatar} onPress={() => console.log('Profile Pressed')} >
                    <Text style={styles.avatarText}>{user?.username.charAt(0).toUpperCase()}</Text>
                </TouchableOpacity>
            </View>
            <View style={styles.videoInfo}>
                <Text style={styles.username}>{user?.username || "username"}</Text>
                <Text style={styles.description}>{description || "description"}</Text>
            </View>
        </View>
    )
}
const styles = StyleSheet.create({
    interactionBar: {
        position: 'absolute',
        right: 20,
        bottom: 20,
        alignItems: 'center',
        gap: 25
    },
    interactionButton: {
        alignItems: 'center',
        gap: 5
    },
    interactionText: {
        color: 'white',
        fontSize: 12,
        fontWeight: '600'
    },
    avatar: {
        width: 35,
        height: 35,
        borderRadius: 20,
        backgroundColor: 'white',
        justifyContent: 'center',
        alignItems: 'center'
    },
    avatarText: {
        color: '#000',
        fontSize: 20,
        fontWeight: 'bold'
    },
    videoInfo: {
        position: 'absolute',
        left: 20,
        bottom: 20,
        gap: 10
    },
    username: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold'
    },
    description: {
        color: 'white',
    },

});
