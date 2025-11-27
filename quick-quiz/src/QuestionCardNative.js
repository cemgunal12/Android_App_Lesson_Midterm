import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';

function QuestionCardNative({ question, onAnswerClick }) {
    return (
        <View style={styles.card}>
            <Text style={styles.questionText}>{question.question}</Text>

            <View style={styles.optionsContainer}>
                {question.options.map((option, index) => (
                    <TouchableOpacity
                        key={index}
                        onPress={() => onAnswerClick(option)}
                        style={styles.optionButton}
                    >
                        <Text style={styles.buttonText}>{option}</Text>
                    </TouchableOpacity>
                ))}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: 'white',
        padding: 20,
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
    questionText: {
        fontSize: 16,
        color: '#444',
        marginBottom: 20,
        textAlign: 'center',
        lineHeight: 24,
        fontWeight: '600',
    },
    optionsContainer: {
        width: '100%',
        gap: 12,
    },
    optionButton: {
        backgroundColor: '#3498db',
        padding: 12,
        borderRadius: 8,
        marginBottom: 8,
        alignItems: 'center',
    },
    buttonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: '500',
    },
});

export default QuestionCardNative;
