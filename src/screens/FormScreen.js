import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';

const FormScreen = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
    });

    const [errors, setErrors] = useState({});

    const validate = () => {
        let tempErrors = {};
        let isValid = true;

        if (!formData.name.trim()) {
            tempErrors.name = 'El nombre es requerido.';
            isValid = false;
        }

        const emailRegex = /\S+@\S+\.\S+/;
        if (!formData.email.trim()) {
            tempErrors.email = 'El email es requerido.';
            isValid = false;
        } else if (!emailRegex.test(formData.email)) {
            tempErrors.email = 'El email no es válido.';
            isValid = false;
        }

        if (!formData.password) {
            tempErrors.password = 'La contraseña es requerida.';
            isValid = false;
        } else if (formData.password.length < 6) {
            tempErrors.password = 'La contraseña debe tener al menos 6 caracteres.';
            isValid = false;
        }

        setErrors(tempErrors);
        return isValid;
    };

    const handleInputChange = (field, value) => {
        setFormData({
            ...formData,
            [field]: value,
        });
    };

    const handleSubmit = () => {
        if (validate()) {
            // Lógica de envío de datos (ej. a una API)
            console.log('Datos enviados:', formData);
            Alert.alert('Éxito', 'El formulario se ha enviado correctamente.');
            // Limpiar formulario después del envío
            setFormData({ name: '', email: '', password: '' });
            setErrors({});
        } else {
            console.log('Validación fallida');
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Formulario de Registro</Text>

            <Text style={styles.label}>Nombre</Text>
            <TextInput
                style={styles.input}
                placeholder="Ingresa tu nombre"
                value={formData.name}
                onChangeText={(value) => handleInputChange('name', value)}
            />
            {errors.name && <Text style={styles.errorText}>{errors.name}</Text>}

            <Text style={styles.label}>Email</Text>
            <TextInput
                style={styles.input}
                placeholder="Ingresa tu email"
                value={formData.email}
                onChangeText={(value) => handleInputChange('email', value)}
                keyboardType="email-address"
                autoCapitalize="none"
            />
            {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}

            <Text style={styles.label}>Contraseña</Text>
            <TextInput
                style={styles.input}
                placeholder="Ingresa tu contraseña"
                value={formData.password}
                onChangeText={(value) => handleInputChange('password', value)}
                secureTextEntry
            />
            {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}

            <View style={styles.buttonContainer}>
                <Button title="Enviar" onPress={handleSubmit} />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#f5f5f5',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
    },
    label: {
        fontSize: 16,
        marginBottom: 5,
        color: '#333',
    },
    input: {
        backgroundColor: '#fff',
        paddingHorizontal: 15,
        paddingVertical: 10,
        borderRadius: 5,
        borderWidth: 1,
        borderColor: '#ddd',
        marginBottom: 5,
    },
    errorText: {
        color: 'red',
        fontSize: 12,
        marginBottom: 10,
    },
    buttonContainer: {
        marginTop: 20,
    },
});

export default FormScreen;
