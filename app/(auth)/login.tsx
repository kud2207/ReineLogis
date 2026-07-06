import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Image,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import COLORS from '@/src/consts/color';
import { AuthService } from '@/src/services/auth.service'; // ✅ Import du service


export default function LoginScreen() {
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false); // ✅ État de chargement


const handleLogin = async () => {
  if (!email.trim() || !password.trim()) {
    Alert.alert('Champs manquants', 'Veuillez entrer votre email et mot de passe.');
    return;
  }

  setIsLoading(true);

  const result = await AuthService.login(email, password);

  setIsLoading(false);

  if (result.success && result.user) {
    if (result.user.role === 'tenant') {
      router.replace('/(tabs)');
    } else {
      router.replace('/(owner)');
    }
  } else {
    Alert.alert('Échec de connexion', result.error || 'Email ou mot de passe incorrect.');
  }
};
  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>

        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}>

          {/* Logo */}
          <View style={styles.header}>
            <Image
              source={require('@/src/assets/LogoReine.png')}
              style={styles.logo}
              resizeMode="contain"
            />

            <Text style={styles.title}>Welcome Back</Text>

            <Text style={styles.subtitle}>
              Sign in to continue to Reine Logis
            </Text>
          </View>

          {/* Formulaire */}
          <View style={styles.form}>

            <View style={styles.inputContainer}>
              <MaterialIcons
                name="email"
                size={22}
                color={COLORS.grey}
              />

              <TextInput
                style={styles.input}
                placeholder="Email Address"
                placeholderTextColor={COLORS.grey}
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
              />
            </View>

            <View style={styles.inputContainer}>
              <MaterialIcons
                name="lock"
                size={22}
                color={COLORS.grey}
              />

              <TextInput
                style={styles.input}
                placeholder="Password"
                placeholderTextColor={COLORS.grey}
                secureTextEntry={!showPassword}
                value={password}
                onChangeText={setPassword}
              />

              <Pressable
                onPress={() => setShowPassword(!showPassword)}>
                <MaterialIcons
                  name={showPassword ? 'visibility' : 'visibility-off'}
                  size={22}
                  color={COLORS.grey}
                />
              </Pressable>
            </View>

            <Pressable>
              <Text style={styles.forgotPassword}>
                Forgot Password?
              </Text>
            </Pressable>

            <Pressable
              style={[styles.loginButton, isLoading && styles.loginButtonDisabled]}
              onPress={handleLogin}
              disabled={isLoading}>
              {isLoading ? (
                <ActivityIndicator color="#FFF" size="small" />
              ) : (
                <Text style={styles.loginButtonText}>
                  Login
                </Text>
              )}
            </Pressable>

            <View style={styles.divider}>
              <View style={styles.line} />
              <Text style={styles.or}>OR</Text>
              <View style={styles.line} />
            </View>

            <View style={styles.socialRow}>
              <Pressable style={styles.socialButton}>
                <MaterialIcons
                  name="mail"
                  size={24}
                  color="#DB4437"
                />
              </Pressable>

              <Pressable style={styles.socialButton}>
                <MaterialIcons
                  name="facebook"
                  size={24}
                  color="#1877F2"
                />
              </Pressable>

              <Pressable style={styles.socialButton}>
                <MaterialIcons
                  name="smartphone"
                  size={24}
                  color="#000"
                />
              </Pressable>
            </View>

            <Text style={styles.socialText}>
              Continue with social networks
            </Text>

            <View style={styles.signupContainer}>
              <Text style={styles.signupText}>
                {" Don't have an account?"}
              </Text>

              <Pressable
                onPress={() => router.push('/(auth)/signup')}>
                <Text style={styles.signupLink}>
                  {' '}Sign Up
                </Text>
              </Pressable>
            </View>

          </View>

        </ScrollView>

      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },

  content: {
    flexGrow: 1,
    paddingHorizontal: 25,
    paddingTop: 30,
    paddingBottom: 30,
  },

  header: {
    alignItems: 'center',
    marginBottom: 35,
  },

  logo: {
    width: 100,
    height: 100,
    borderRadius: 55,
    backgroundColor: '#FFFFFF',
    padding: 12,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.12,
    shadowRadius: 12,

    elevation: 8,

    marginBottom: 10,
  },
  title: {
    fontSize: 30,
    fontWeight: '700',
    color: COLORS.dark,
  },

  subtitle: {
    fontSize: 15,
    color: COLORS.grey,
    marginTop: 8,
    textAlign: 'center',
  },

  form: {
    gap: 18,
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.light,
    borderRadius: 18,
    paddingHorizontal: 18,
    height: 58,
  },

  input: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
    color: COLORS.dark,
  },

  forgotPassword: {
    textAlign: 'right',
    color: COLORS.blue,
    fontWeight: '600',
  },

  loginButton: {
    height: 58,
    borderRadius: 18,
    backgroundColor: '#1B4D3E',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 5,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  loginButtonDisabled: {
    backgroundColor: '#999',
  },

  loginButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },

  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },

  line: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.light,
  },

  or: {
    marginHorizontal: 15,
    color: COLORS.grey,
    fontWeight: '600',
  },

  socialRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
  },

  socialButton: {
    width: 55,
    height: 55,
    borderRadius: 15,
    backgroundColor: COLORS.light,
    justifyContent: 'center',
    alignItems: 'center',
  },

  socialText: {
    textAlign: 'center',
    color: COLORS.grey,
    marginTop: -5,
  },

  signupContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
  },

  signupText: {
    color: COLORS.grey,
    fontSize: 15,
  },

  signupLink: {
    color: COLORS.blue,
    fontWeight: '700',
    fontSize: 15,
  },
});