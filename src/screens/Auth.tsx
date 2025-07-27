import React, { useState } from 'react';
import { View, StyleSheet, Image, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { Button, Text, TextInput, useTheme } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import {useNavigation} from '@react-navigation/native';

export function SignInScreen() {
  const navigation = useNavigation()
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [secureTextEntry, setSecureTextEntry] = useState(true);
  const { colors } = useTheme();

  const handleLogin = () => {
    // Lógica de autenticação aqui
    console.log('Login attempt with:', email, password);
    // navigation.navigate('Home');
  };

  const handleForgotPassword = () => {
    // Navegar para tela de recuperação de senha
    console.log('Forgot password clicked');
  };

  return (
    <LinearGradient
      colors={['#1a2a6c', '#b21f1f', '#fdbb2d']}
      style={styles.container}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardAvoidingView}
      >
        <View style={styles.content}>
          {/* Logo */}
          
          
          <Text variant="headlineMedium" style={styles.title}>
            Acesse sua conta
          </Text>
          
          {/* Campos de entrada */}
          <TextInput
            label="Email"
            value={email}
            onChangeText={setEmail}
            mode="outlined"
            style={styles.input}
            keyboardType="email-address"
            autoCapitalize="none"
            left={<TextInput.Icon icon="email" />}
            theme={{ colors: { primary: colors.primary } }}
          />
          
          <TextInput
            label="Senha"
            value={password}
            onChangeText={setPassword}
            mode="outlined"
            style={styles.input}
            secureTextEntry={secureTextEntry}
            right={
              <TextInput.Icon 
                icon={secureTextEntry ? "eye-off" : "eye"} 
                onPress={() => setSecureTextEntry(!secureTextEntry)}
              />
            }
            left={<TextInput.Icon icon="lock" />}
            theme={{ colors: { primary: colors.primary } }}
          />
          
          {/* Botão de esqueci a senha */}
          <TouchableOpacity onPress={handleForgotPassword}>
            <Text style={styles.forgotPassword}>Esqueceu sua senha?</Text>
          </TouchableOpacity>
          
          {/* Botão de login */}
          <Button 
            mode="contained" 
            onPress={handleLogin}
            style={styles.loginButton}
            labelStyle={styles.loginButtonText}
          >
            Entrar
          </Button>
          
          {/* Divisor */}
          <View style={styles.dividerContainer}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>OU</Text>
            <View style={styles.dividerLine} />
          </View>
          
          {/* Botão de cadastro */}
          <Button 
            mode="outlined" 
            onPress={() => navigation.navigate('SignUp')}
            style={styles.signUpButton}
            labelStyle={styles.signUpButtonText}
          >
            Criar nova conta
          </Button>
        </View>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    margin: 16,
    borderRadius: 16,
  },
  logo: {
    width: 150,
    height: 150,
    alignSelf: 'center',
    marginBottom: 32,
  },
  title: {
    textAlign: 'center',
    marginBottom: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  input: {
    marginBottom: 16,
    backgroundColor: 'white',
  },
  forgotPassword: {
    textAlign: 'right',
    color: '#1a73e8',
    marginBottom: 24,
  },
  loginButton: {
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: '#1a2a6c',
    marginBottom: 16,
  },
  loginButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 16,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#ddd',
  },
  dividerText: {
    marginHorizontal: 8,
    color: '#777',
  },
  signUpButton: {
    paddingVertical: 8,
    borderRadius: 8,
    borderColor: '#1a2a6c',
    marginBottom: 16,
  },
  signUpButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1a2a6c',
  },
});