import { Entypo, Feather, MaterialCommunityIcons } from '@expo/vector-icons'
import { Tabs } from 'expo-router'
import React from 'react'
import { useColorScheme } from 'react-native'

export default function TabsLayout() {
    const colorScheme = useColorScheme()
    return (
        <Tabs screenOptions={{ tabBarActiveTintColor: "white", tabBarInactiveTintColor: "gray", tabBarStyle: { backgroundColor: "black" } }}>
            <Tabs.Screen
                name="index"
                options={{
                    title: "Home",
                    headerShown: false,
                    tabBarIcon: ({ color, size }) => (
                        <Entypo name="home" color={color} size={size} />
                    ),
                }}
            />
            <Tabs.Screen
                name="friends"
                options={{
                    title: "Friends",
                    headerShown: false,

                    tabBarIcon: ({ color, size }) => (
                        <Feather name="users" color={color} size={size} />
                    ),
                }}
            />
            <Tabs.Screen
                name="newPost"

                options={{
                    headerShown: false,
                    title: "New Post",
                    tabBarIcon: ({ color, size }) => (
                        <Feather name="plus-square" color={color} size={size} />
                    ),
                }} />



            <Tabs.Screen
                name="inbox"
                options={{
                    title: "Inbox",
                    headerShown: false,

                    tabBarIcon: ({ color, size }) => (
                        <MaterialCommunityIcons name="message-minus-outline" color={color} size={size} />
                    ),
                }}
            />

            <Tabs.Screen
                name="profile"
                options={{
                    title: "Profile",
                    headerShown: false,
                    tabBarIcon: ({ color, size }) => (
                        <Feather name="user" color={color} size={size} />
                    ),
                }}
            />
        </Tabs>
    )
}