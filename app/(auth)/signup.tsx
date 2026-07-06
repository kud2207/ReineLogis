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

export default function SignupScreen() {
  const router = useRouter();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState<'tenant' | 'owner' | null>(null);
  const [isLoading, setIsLoading] = useState(false); // ✅ État de chargement



const handleSignup = async () => {
  if (!name.trim() || !email.trim() || !password.trim() || !confirmPassword.trim()) {
    Alert.alert('Champs manquants', 'Veuillez remplir tous les champs.');
    return;
  }

  if (password !== confirmPassword) {
    Alert.alert('Erreur', 'Les mots de passe ne correspondent pas.');
    return;
  }

  if (password.length < 6) {
    Alert.alert('Mot de passe trop faible', 'Minimum 6 caractères.');
    return;
  }

  if (!selectedRole) {
    Alert.alert('Rôle manquant', 'Veuillez choisir votre rôle.');
    return;
  }

  setIsLoading(true);

  const result = await AuthService.signup(email, password, name, selectedRole);

  setIsLoading(false);

  if (result.success && result.user) {
    if (selectedRole === 'tenant') {
      router.replace('/(tabs)');
    } else {
      router.replace('/(owner)');
    }
  } else {
    Alert.alert('Erreur', result.error || 'Erreur lors de la création.');
  }
};
  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}>

          {/* Logo */}
          <View style={styles.header}>
            <Image
              source={require('@/src/assets/LogoReine.png')}
              style={styles.logo}
              resizeMode="contain"
            />

            <Text style={styles.title}>Create Account</Text>

            <Text style={styles.subtitle}>
              Create your account to start exploring
            </Text>
          </View>

          {/* Form */}
          <View style={styles.form}>

            <View style={styles.inputContainer}>
              <MaterialIcons
                name="person"
                size={22}
                color={COLORS.grey}
              />

              <TextInput
                style={styles.input}
                placeholder="Full Name"
                placeholderTextColor={COLORS.grey}
                value={name}
                onChangeText={setName}
              />
            </View>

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

            <View style={styles.inputContainer}>
              <MaterialIcons
                name="lock-outline"
                size={22}
                color={COLORS.grey}
              />

              <TextInput
                style={styles.input}
                placeholder="Confirm Password"
                placeholderTextColor={COLORS.grey}
                secureTextEntry={!showPassword}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
              />
            </View>

            {/* Sélecteur de rôle */}
            <View style={styles.roleSection}>
              <Text style={styles.roleLabel}>I am a:</Text>
              
              <View style={styles.roleButtons}>
                <Pressable
                  style={[
                    styles.roleButton,
                    selectedRole === 'tenant' && styles.roleButtonActive,
                  ]}
                  onPress={() => setSelectedRole('tenant')}>
                  <MaterialIcons
                    name="person-search"
                    size={24}
                    color={selectedRole === 'tenant' ? '#FFF' : COLORS.grey}
                  />
                  <Text
                    style={[
                      styles.roleButtonText,
                      selectedRole === 'tenant' && styles.roleButtonTextActive,
                    ]}>
                    Tenant
                  </Text>
                </Pressable>

                <Pressable
                  style={[
                    styles.roleButton,
                    selectedRole === 'owner' && styles.roleButtonActive,
                  ]}
                  onPress={() => setSelectedRole('owner')}>
                  <MaterialIcons
                    name="business"
                    size={24}
                    color={selectedRole === 'owner' ? '#FFF' : COLORS.grey}
                  />
                  <Text
                    style={[
                      styles.roleButtonText,
                      selectedRole === 'owner' && styles.roleButtonTextActive,
                    ]}>
                    Owner
                  </Text>
                </Pressable>
              </View>
            </View>

            <Pressable
              style={[styles.signupButton, isLoading && styles.signupButtonDisabled]}
              onPress={handleSignup}
              disabled={isLoading}>
              {isLoading ? (
                <ActivityIndicator color="#FFF" size="small" />
              ) : (
                <Text style={styles.signupButtonText}>
                  Create Account
                </Text>
              )}
            </Pressable>

            <View style={styles.divider}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>OR</Text>
              <View style={styles.dividerLine} />
            </View>

            <View style={styles.socialRow}>
              <Pressable style={styles.socialIconBtn}>
                <MaterialIcons
                  name="mail"
                  size={24}
                  color="#DB4437"
                />
              </Pressable>

              <Pressable style={styles.socialIconBtn}>
                <MaterialIcons
                  name="facebook"
                  size={24}
                  color="#1877F2"
                />
              </Pressable>

              <Pressable style={styles.socialIconBtn}>
                <MaterialIcons
                  name="smartphone"
                  size={24}
                  color="#000"
                />
              </Pressable>
            </View>

            <Text style={styles.socialLabel}>
              Continue with social networks
            </Text>

            <View style={styles.loginContainer}>
              <Text style={styles.loginText}>
                Already have an account?
              </Text>

              <Pressable
                onPress={() => router.push('/(auth)/login')}>
                <Text style={styles.loginLink}>
                  {' '}Login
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
    paddingTop: 15,
    paddingBottom: 20,
  },

  header: {
    alignItems: 'center',
    marginBottom: 18,
  },

  logo: {
    width: 110,
    height: 110,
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

    marginBottom: 0,
  },

  title: {
    fontSize: 30,
    fontWeight: '700',
    color: COLORS.dark,
  },

  subtitle: {
    marginTop: 5,
    fontSize: 15,
    color: COLORS.grey,
    textAlign: 'center',
  },

  form: {
    gap: 12,
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.light,
    borderRadius: 30,
    paddingHorizontal: 18,
    height: 58,
  },

  input: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
    color: COLORS.dark,
  },

  roleSection: {
    marginTop: 5,
  },

  roleLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.dark,
    marginBottom: 10,
    marginLeft: 5,
  },

  roleButtons: {
    flexDirection: 'row',
    gap: 12,
  },

  roleButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.light,
    borderRadius: 30,
    height: 58,
    gap: 8,
    borderWidth: 2,
    borderColor: 'transparent',
  },

  roleButtonActive: {
    backgroundColor: '#1B4D3E',
    borderColor: '#1B4D3E',
  },

  roleButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.grey,
  },

  roleButtonTextActive: {
    color: '#FFF',
  },

  signupButton: {
    height: 58,
    borderRadius: 30,
    backgroundColor: '#1B4D3E',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },

  signupButtonDisabled: {
    backgroundColor: '#999',
  },

  signupButtonText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: '700',
  },

  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 12,
  },

  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E6E6E6',
  },

  dividerText: {
    marginHorizontal: 15,
    color: COLORS.grey,
    fontWeight: '600',
  },

  socialRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 18,
  },

  socialIconBtn: {
    width: 55,
    height: 55,
    borderRadius: 28,
    backgroundColor: COLORS.light,
    justifyContent: 'center',
    alignItems: 'center',
  },

  socialLabel: {
    textAlign: 'center',
    color: COLORS.grey,
    fontSize: 12,
    marginTop: 8,
  },

  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 18,
  },

  loginText: {
    color: COLORS.grey,
    fontSize: 15,
  },

  loginLink: {
    color: '#1B4D3E',
    fontWeight: '700',
    fontSize: 15,
  },
});