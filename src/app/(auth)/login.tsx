import { useAuthStore } from '@/stores/useAuthStore'
import { Link } from 'expo-router'
import React, { useState } from 'react'
import { Alert, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'

export default function Login() {
    const [email, setEmail] = useState<string>('')
    const [password, setPassword] = useState<string>('')
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const login = useAuthStore((state) => state.login)

    const handleLogin = async () => {
        if (!email || !password) {
            Alert.alert('Error', 'Please fill in all fields')
            return
        }

        try {
            setIsLoading(true)
            await login(email, password)
        } catch (error) {
            console.log(error)
            Alert.alert('Error', 'Invalid email or password')
        } finally {
            setIsLoading(false)
        }
    }


    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.container}
        >
            <Text style={styles.title}>Welcome back!</Text>
            <Text style={styles.subtitle}>Login to your account</Text>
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
            <TouchableOpacity
                style={styles.button}
                onPress={handleLogin}
                disabled={isLoading}
            >
                <Text style={styles.buttonText}>{isLoading ? 'Logging in...' : 'Login'}</Text>
            </TouchableOpacity>
            <View style={styles.footer}>
                <Text style={styles.footerText}>Don't have an account? </Text>
                <Link href={"/register"}>
                    <Text style={styles.linkText}>Sign Up</Text>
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
        fontSize: 32,
        fontWeight: 'bold',
        color: 'white',
        marginBottom: 5,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 16,
        color: '#999',
        marginBottom: 45,
        textAlign: 'center',
    },
    input: {
        backgroundColor: '#1a1a1a',
        padding: 15,
        borderRadius: 10,
        marginBottom: 15,
        fontSize: 16,
        color: 'white',
        borderWidth: 1,
        borderColor: '#333',
        width: '80%',
    },
    button: {
        width: '80%',
        height: 50,
        backgroundColor: '#1DB954',
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 10,
    },
    buttonText: {
        color: 'white',
        fontSize: 17,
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
    linkText: {
        color: '#1DB954',
        fontSize: 16,
        fontWeight: 'bold',
    },
})
