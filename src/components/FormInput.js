import { View, Text, TextInput, StyleSheet } from 'react-native';
import { colors, spacing, radius } from '../styles/theme';

export default function FormInput({
    label,
    value,
    onChangeText,
    placeholder,
    keyboardType,
    error,
    secureTextEntry,
}) {
    return (
        <View style={styles.container}>
            {label ? <Text style={styles.label}>{label}</Text> : null}
            <TextInput
                value={value}
                onChangeText={onChangeText}
                placeholder={placeholder}
                placeholderTextColor={colors.subtext}
                keyboardType={keyboardType}
                secureTextEntry={secureTextEntry}
                style={[styles.input, error && { borderColor: colors.danger }]}
            />
            {error ? <Text style={styles.error}>{error}</Text> : null}
        </View>
    );
}
const styles = StyleSheet.create({
    container: { marginBottom: spacing(2) },
    label: { color: colors.text, marginBottom: spacing(0.5), fontWeight: '600' },
    input: {
        backgroundColor: colors.card,
        color: colors.text,
        borderWidth: 1,
        borderColor: colors.border,
        paddingHorizontal: spacing(1.5),
        paddingVertical: spacing(1),
        borderRadius: radius,
    },
    error: { color: colors.danger, marginTop: spacing(0.5) },
});
