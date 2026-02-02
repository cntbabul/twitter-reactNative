import { useAuthStore } from '@/stores/useAuthStore';
import { Redirect, Stack } from 'expo-router';
import React from 'react';

export default function ProtectedLayout() {
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

    if (!isAuthenticated) {
        return <Redirect href="/login" />
    }

    return (
        <Stack screenOptions={{ headerShown: false }} />
    )
}
