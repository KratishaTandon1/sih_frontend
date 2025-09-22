import AsyncStorage from '@react-native-async-storage/async-storage';
import { Picker } from '@react-native-picker/picker';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, KeyboardAvoidingView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity } from 'react-native';

export default function Login() {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [language, setLanguage] = useState('Hindi');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async () => {
    if (!name || !password) {
      Alert.alert('Error', 'Please enter name and password');
      return;
    }

    setIsLoading(true);

    try {
      // Look for user with simple key format
      const userKey = name.trim().toLowerCase();
      const storedUserData = await AsyncStorage.getItem(userKey);
      
      console.log('🔍 Looking for user:', userKey);
      console.log('📦 Found data:', storedUserData);

      if (storedUserData) {
        const userData = JSON.parse(storedUserData);
        
        // Check if password matches
        if (userData.password === password) {
          Alert.alert(
            'Welcome!',
            `Hello ${userData.name}! Going to dashboard.`,
            [
              {
                text: 'OK',
                onPress: () => router.replace('/(tabs)')
              }
            ]
          );
        } else {
          Alert.alert('Error', 'Wrong password. Please try again.');
        }
      } else {
        Alert.alert(
          'User Not Found',
          'No user found with this name. Please register first.',
          [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Register', onPress: () => router.replace('/register') }
          ]
        );
      }

    } catch (error) {
      console.error('❌ Login error:', error);
      Alert.alert('Error', 'Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior="padding">
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Text style={styles.appName}>🌾 Kisaan Sethu</Text>
        <Text style={styles.slogan}>Aapka Apna Maargdarshak</Text>

        <Text style={styles.title}>Login</Text>

        <TextInput 
          style={styles.input} 
          placeholder="Your Name" 
          value={name} 
          onChangeText={setName}
          placeholderTextColor="#666"
        />
        
        <TextInput
          style={styles.input}
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          placeholderTextColor="#666"
        />

        <Text style={styles.label}>Select Language</Text>
        <Picker 
          selectedValue={language} 
          style={styles.input} 
          onValueChange={(itemValue) => setLanguage(itemValue)}
        >
          <Picker.Item label="हिन्दी" value="Hindi" />
          <Picker.Item label="English" value="English" />
          <Picker.Item label="ਪੰਜਾਬੀ" value="Punjabi" />
          <Picker.Item label="मराठी" value="Marathi" />
          <Picker.Item label="ગુજરાતી" value="Gujarati" />
        </Picker>

        <TouchableOpacity 
          style={[styles.button, isLoading && styles.buttonDisabled]} 
          onPress={handleLogin}
          disabled={isLoading}
        >
          <Text style={styles.buttonText}>
            {isLoading ? 'Logging in...' : 'Log In'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.replace('/register')}>
          <Text style={styles.linkText}>Don't have account? Register here</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#4CAF50' },
  scrollContainer: { flexGrow: 1, justifyContent: 'center', padding: 20 },
  appName: { fontSize: 40, color: 'white', fontWeight: 'bold', textAlign: 'center' },
  slogan: { color: '#c8e6c9', fontSize: 16, textAlign: 'center', marginBottom: 30, fontStyle: 'italic' },
  title: { fontSize: 32, color: 'white', fontWeight: 'bold', marginBottom: 40, textAlign: 'center' },
  label: { fontSize: 16, color: 'white', fontWeight: 'bold', marginBottom: 8, marginTop: 10 },
  input: { backgroundColor: 'white', borderRadius: 10, padding: 15, marginBottom: 20, fontSize: 16 },
  button: { backgroundColor: '#2E7D32', borderRadius: 25, paddingVertical: 15, marginBottom: 20 },
  buttonDisabled: { backgroundColor: '#666' },
  buttonText: { color: 'white', fontSize: 18, fontWeight: 'bold', textAlign: 'center' },
  linkText: { color: '#aeea00', textAlign: 'center', fontWeight: '600' },
});
