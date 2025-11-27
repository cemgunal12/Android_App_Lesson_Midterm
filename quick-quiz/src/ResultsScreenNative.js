import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

function ResultsScreenNative({ score, totalQuestions, onRestart }) {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Quiz Finished!</Text>
            <Text style={styles.scoreText}>You scored {score} out of {totalQuestions}.</Text>

            <TouchableOpacity
                onPress={onRestart}
                style={styles.restartButton}
            >
                <Text style={styles.buttonText}>Restart Quiz</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: 'white',
        padding: 30,
        borderRadius: 15,
        width: '90%',
        maxWidth: 500,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 15,
        elevation: 5,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#2c3e50',
        marginBottom: 15,
    },
    scoreText: {
        fontSize: 18,
        color: '#555',
        marginBottom: 20,
        textAlign: 'center',
    },
    restartButton: {
        backgroundColor: '#2ecc71',
        paddingVertical: 12,
        paddingHorizontal: 30,
        borderRadius: 8,
        marginTop: 10,
    },
    buttonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
        textAlign: 'center',
    },
});

export default ResultsScreenNative;
