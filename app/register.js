import AsyncStorage from '@react-native-async-storage/async-storage';
import { Picker } from '@react-native-picker/picker';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, KeyboardAvoidingView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity } from 'react-native';

export default function Register() {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [language, setLanguage] = useState('Hindi');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleRegister = async () => {
    if (!name || !password) {
      Alert.alert('Error', 'Please fill name and password');
      return;
    }

    setIsLoading(true);

    try {
      // Create user data - SIMPLE FORMAT
      const userData = {
        name: name.trim(),
        password: password,
        language: language
      };

      // Save with simple key format
      const userKey = name.trim().toLowerCase();
      await AsyncStorage.setItem(userKey, JSON.stringify(userData));
      
      console.log('✅ User registered:', userKey, userData);
      
      Alert.alert(
        'Success!',
        `${name} registered successfully!\nNow you can login with same name and password.`,
        [
          {
            text: 'Go to Login',
            onPress: () => router.replace('/login')
          }
        ]
      );

    } catch (error) {
      console.error('❌ Registration error:', error);
      Alert.alert('Error', 'Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior="padding">
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Text style={styles.appName}>🌾 Kisaan Sethu</Text>
        <Text style={styles.slogan}>Aapka Apna Maargdarshak</Text>

        <Text style={styles.title}>Register</Text>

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
          onPress={handleRegister}
          disabled={isLoading}
        >
          <Text style={styles.buttonText}>
            {isLoading ? 'Registering...' : 'Register'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.replace('/login')}>
          <Text style={styles.linkText}>Already have account? Login here</Text>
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
