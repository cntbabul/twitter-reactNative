import { supabase } from '@/lib/supabase'
import { useAuthStore } from '@/stores/useAuthStore'
import { Link } from 'expo-router'
import React, { useEffect, useState } from 'react'
import { Alert, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'

export default function Register() {
    const [email, setEmail] = useState<string>('')
    const [password, setPassword] = useState<string>('')
    const [username, setUsername] = useState<string>('')
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [usernameStatus, setUsernameStatus] = useState<'idle' | 'checking' | 'available' | 'taken'>('idle')
    const register = useAuthStore((state) => state.register)

    useEffect(() => {
        if (!username) {
            setUsernameStatus('idle')
            return
        }
        setUsernameStatus('checking')
        const timer = setTimeout(async () => {
            try {
                // Check if username exists in profiles table
                const { data, error } = await supabase
                    .from('profiles')
                    .select('username')
                    .eq('username', username)
                    .maybeSingle()

                if (data) {
                    setUsernameStatus('taken')
                } else {
                    setUsernameStatus('available')
                }
            } catch (err) {
                console.log('Error checking username:', err)
                setUsernameStatus('idle')
            }
        }, 500) // 500ms debounce

        return () => clearTimeout(timer)
    }, [username])

    const handleRegister = async () => {
        if (!email || !password || !username) {
            Alert.alert('Error', 'Please fill in all fields')
            return;
        }

        if (usernameStatus === 'taken') {
            Alert.alert('Error', 'Username is already taken')
            return;
        }

        try {
            setIsLoading(true)
            await register(email, password, username)
        } catch (error) {
            console.log(error)
            Alert.alert('Error', 'Invalid email or password. Please try again.')
        } finally {
            setIsLoading(false)
        }
    }


    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.container}
        >
            <Text style={styles.title}>Create account</Text>
            <Text style={styles.subtitle}>Sign up to continue</Text>

            <View style={styles.inputContainer}>
                <TextInput
                    style={[styles.input, { width: '100%', marginBottom: 0 }]}
                    placeholder='Username'
                    placeholderTextColor="#666"
                    value={username}
                    onChangeText={setUsername}
                    autoCapitalize='none'
                />
                {usernameStatus === 'checking' && <Text style={styles.statusText}>Checking...</Text>}
                {usernameStatus === 'taken' && <Text style={[styles.statusText, styles.errorText]}>Username taken</Text>}
                {usernameStatus === 'available' && <Text style={[styles.statusText, styles.successText]}>Username available</Text>}
            </View>

            <TextInput
                style={styles.input}
                placeholder='Email'
                placeholderTextColor="#666"
                value={email}
                onChangeText={setEmail}
                keyboardType='email-address'
                autoCapitalize='none'
            />
            <TextInput
                style={styles.input}
                placeholder='Password'
                placeholderTextColor="#666"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
            />
            <TouchableOpacity style={styles.button} onPress={handleRegister} disabled={isLoading || usernameStatus === 'taken'}>
                <Text style={styles.buttonText}>{isLoading ? 'Creating Account...' : 'Create Account'}</Text>
            </TouchableOpacity>
            <View style={styles.footer}>
                <Text style={styles.footerText}>Already have an account? </Text>
                <Link href={"/login"}>
                    <Text style={styles.linkText}>Sign In</Text>
                </Link>
            </View>
        </KeyboardAvoidingView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: 'white',
        marginBottom: 20,
    },
    subtitle: {
        fontSize: 16,
        color: 'white',
        marginBottom: 20,
    },
    inputContainer: {
        width: '80%',
        marginBottom: 20,
    },
    input: {
        width: '80%',
        height: 50,
        backgroundColor: 'white',
        borderRadius: 10,
        padding: 10,
        marginBottom: 20,
    },
    statusText: {
        fontSize: 12,
        marginTop: 5,
        marginLeft: 5,
        color: '#999',
    },
    errorText: {
        color: '#ff4444',
    },
    successText: {
        color: '#00C851',
    },
    buttonText: {
        color: 'white',
        fontSize: 17,
        fontWeight: 'bold',
    },
    button: {
        width: '80%',
        height: 50,
        backgroundColor: '#1a1a1a',
        padding: 15,
        borderRadius: 10,
        marginBottom: 15,
        fontSize: 16,
        color: 'white',
        borderWidth: 1,
        borderColor: '#333',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 10,
    },
    linkText: {
        color: '#1DB954',
        fontSize: 16,
        fontWeight: 'bold',
    },
    footer: {
        flexDirection: 'row',
        marginTop: 20,
    },
    footerText: {
        color: 'white',
        fontSize: 16,
    },
})
