import { createPost, uploadVideoToStorage } from '@/services/posts';
import { useAuthStore } from '@/stores/useAuthStore';
import { Ionicons } from '@expo/vector-icons';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { CameraType, CameraView, useCameraPermissions, useMicrophonePermissions } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import * as Linking from 'expo-linking';
import { router } from 'expo-router';
import { useVideoPlayer, VideoView } from 'expo-video';
import React, { useEffect, useRef, useState } from 'react';
import { Alert, Button, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';


export default function NewPostScreen() {
    const [facing, setFacing] = useState<CameraType>('back');
    const [isRecording, setIsRecording] = useState<boolean>(false);
    const [video, setVideo] = useState<string>();
    const [description, setDescription] = useState<string>('');
    const user = useAuthStore((state) => state.user);
    const cameraRef = useRef<CameraView>(null);
    const queryClient = useQueryClient();
    const [permission, requestPermission] = useCameraPermissions();
    const [micPermission, requestMicPermission] = useMicrophonePermissions();

    const videoPlayer = useVideoPlayer(video || null, (player) => {
        player.loop = true;
        if (video) player.play();
    });

    const { mutate: createNewPost, isPending } = useMutation({
        mutationFn: async ({ video, description }: { video: string, description: string }) => {
            const fileExtension = video.split('.').pop() || 'mp4';
            const fileName = `${user?.id}/${Date.now()}.${fileExtension}`;
            const file = await fetch(video);
            const arrayBuffer = await file.arrayBuffer();
            const fileBuffer = new Uint8Array(arrayBuffer);

            if (user) {
                const videoUrl = await uploadVideoToStorage({ fileName, fileExtension, fileBuffer });
                await createPost({ video_url: videoUrl, description, user_id: user.id });
            }
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['posts'] });
            // videoPlayer.release(); // usage of hook handles lifecycle automatically
            setDescription('');
            setVideo(undefined);
            router.replace('/');
        },
        onError: () => {
            Alert.alert('Error', 'Failed to create post, Try again');
        }
    })
    useEffect(() => {
        (async () => {
            if (permission && !permission.granted && permission.canAskAgain) {
                await requestPermission();
            }
            if (micPermission && !micPermission.granted && micPermission.canAskAgain) {
                await requestMicPermission();
            }
        })()
    }, [permission, micPermission])

    if (!permission || !micPermission) {
        //camera permission are still loading
        return (<View />)
    }
    if ((permission && !permission.granted && !permission.canAskAgain) || (micPermission && !micPermission.granted && !micPermission.canAskAgain)) {
        return (
            <View style={styles.permissionContainer}>
                <Text style={styles.permissionText}>We need your permission to use the camera and microphone</Text>
                <Button title="Grant Permission" onPress={() => Linking.openSettings()}></Button>
            </View>
        )
    }
    const toggleCameraFacing = () => setFacing(current => (current === 'back' ? 'front' : 'back'));
    const selectFromGallery = async () => {
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['videos'],
            allowsEditing: true,
            aspect: [9, 16],
        });
        if (!result.canceled && result.assets && result.assets.length > 0) {
            const uri = result.assets[0].uri;
            setVideo(uri);
        }
    };
    const dismissVideo = () => {
        setVideo(undefined);
    }
    const postVideo = () => {
        if (!video) {
            Alert.alert('Error', 'Please select a video');
            return;
        }
        createNewPost({ video, description });
    }
    const stopRecording = () => {
        setIsRecording(false);
        cameraRef.current?.stopRecording();
    }
    const startRecording = async () => {
        setIsRecording(true);
        const recordedVideo = await cameraRef.current?.recordAsync();
        if (recordedVideo?.uri) {
            const uri = recordedVideo.uri;
            setVideo(uri)
        }
    }
    const renderCamera = () => {
        return (
            <View style={{ flex: 1 }}>
                <CameraView mode='video' ref={cameraRef} style={{ flex: 1 }} facing={facing} />
                <View style={styles.topBar}>
                    <Ionicons name='close' size={40} color='white' onPress={() => router.back()} />
                </View>
                <View style={styles.bottomControls}>
                    <Ionicons name='images' size={40} color='white' onPress={selectFromGallery} />
                    <TouchableOpacity
                        style={[styles.recordButton, isRecording && styles.recordingButton]}
                        onPress={isRecording ? stopRecording : startRecording}
                    >
                    </TouchableOpacity>
                    <Ionicons name='camera-reverse' size={40} color='white' onPress={toggleCameraFacing} />
                </View>
            </View>
        )
    }
    const renderRecorderVideo = () => {
        return (
            <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 10 : 0}
            >
                <Ionicons name='close' size={32} color='white' onPress={dismissVideo} style={styles.closeIcon} />
                <View style={styles.videoWrapper}>
                    <VideoView
                        player={videoPlayer}
                        contentFit='cover'
                        style={styles.video}
                    />
                </View>

                <View style={styles.descriptionContainer}>
                    <TextInput
                        style={styles.input}
                        placeholder='Write a Description...'
                        placeholderTextColor='#aaa'
                        multiline
                        value={description}
                        onChangeText={setDescription}
                    />
                    <TouchableOpacity
                        style={styles.postButton}
                        onPress={postVideo}
                    >
                        <Text style={styles.postText}>Post</Text>
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
        )
    }
    return (
        <>
            {video ? renderRecorderVideo() : renderCamera()}
        </>
    )
}
const styles = StyleSheet.create({
    permissionContainer: {
        flex: 1,
        justifyContent: 'center',
        padding: 20
    },
    permissionText: {
        color: '#fff',
        textAlign: 'center',
        fontSize: 20,
        fontWeight: '700'
    },
    recordButton: {
        width: 80,
        height: 80,
        backgroundColor: '#fff',
        borderRadius: 40
    },
    recordingButton: {
        backgroundColor: '#F44336'
    },
    topBar: {
        position: 'absolute',
        top: 55,
        left: 15
    },
    bottomControls: {
        position: 'absolute',
        bottom: 20,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',
        width: '100%'
    },
    closeIcon: {
        position: 'absolute',
        top: 50,
        left: 20,
        zIndex: 1
    },
    video: {
        flex: 1,
    },
    input: {
        flex: 1,
        color: 'white',
        backgroundColor: '#111',
        borderRadius: 10,
        paddingVertical: 15,
        paddingHorizontal: 10,
        maxHeight: 110
    },
    postText: {
        color: '#fff',
        fontSize: 17,
        fontWeight: '700'
    },
    postButton: {
        backgroundColor: '#1DB954',
        paddingHorizontal: 15,
        paddingVertical: 10,
        borderRadius: 5,
    },
    videoWrapper: { flex: 1 },
    descriptionContainer: {
        paddingHorizontal: 5,
        flexDirection: 'row',
        gap: 10,
        marginBottom: 15
    },
})
