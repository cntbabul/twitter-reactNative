import React from 'react'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'

type FeedTabProps = {
    title: string,
    setActiveTab: (title: string) => void,
    activeTab: string,

}

export default function FeedTab({ title, setActiveTab, activeTab }: FeedTabProps) {
    return (
        <TouchableOpacity onPress={() => setActiveTab(title)} style={styles.tabContainer}>
            <Text style={[styles.tabText, activeTab === title && styles.activeTabText]}>{title}</Text>
            {activeTab === title && <View style={styles.activeDot} />
            }
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    tabContainer: {
        alignItems: 'center',
    },
    tabText: {
        color: "gray",
        fontSize: 17,
        fontWeight: "bold",


    },
    activeTabText: {
        color: "white",
    },
    activeDot: {
        width: 20,
        height: 2,
        backgroundColor: "white",
        marginTop: 4

    }
})
