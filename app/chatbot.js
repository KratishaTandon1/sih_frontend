import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
// You can use a real voice assistant library here

export default function Chatbot() {
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Welcome to Kisaan Sethu Chatbot! How can I help you today?' }
  ]);
  const [input, setInput] = useState('');
  const [listening, setListening] = useState(false);

  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages([...messages, { sender: 'user', text: input }]);
    setInput('');
    // Simulate bot response
    setTimeout(() => {
      setMessages(prev => [...prev, { sender: 'bot', text: 'This is a sample response. (Integrate real AI/voice here)' }]);
    }, 1000);
  };

  const startVoice = () => {
    setListening(true);
    setTimeout(() => {
      setListening(false);
      setInput('Weather today'); // Simulate voice input
    }, 2000);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>🤖 Chatbot & Voice Assistant</Text>
      <ScrollView style={styles.messages} contentContainerStyle={{ paddingBottom: 80 }}>
        {messages.map((msg, idx) => (
          <View key={idx} style={[styles.msg, msg.sender === 'user' ? styles.user : styles.bot]}>
            <Text style={styles.msgText}>{msg.text}</Text>
          </View>
        ))}
      </ScrollView>
      <View style={styles.inputRow}>
        <TouchableOpacity style={styles.voiceBtn} onPress={startVoice}>
          <Text style={styles.voiceIcon}>{listening ? '🔴' : '🎤'}</Text>
        </TouchableOpacity>
        <TextInput
          style={styles.input}
          value={input}
          onChangeText={setInput}
          placeholder="Type your message..."
        />
        <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
          <Text style={styles.sendIcon}>📤</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f1f8e9', paddingTop: 40 },
  header: { fontSize: 22, fontWeight: 'bold', color: '#2E7D32', textAlign: 'center', marginBottom: 10 },
  messages: { flex: 1, paddingHorizontal: 20 },
  msg: { marginVertical: 8, padding: 12, borderRadius: 18, maxWidth: '80%' },
  user: { backgroundColor: '#4CAF50', alignSelf: 'flex-end' },
  bot: { backgroundColor: 'white', alignSelf: 'flex-start', borderWidth: 1, borderColor: '#E0E0E0' },
  msgText: { color: '#2E7D32', fontSize: 15 },
  inputRow: { flexDirection: 'row', alignItems: 'center', padding: 10, backgroundColor: 'white', borderTopWidth: 1, borderColor: '#E0E0E0' },
  input: { flex: 1, borderRadius: 20, borderWidth: 1, borderColor: '#E0E0E0', paddingHorizontal: 15, fontSize: 16, marginHorizontal: 10 },
  sendBtn: { backgroundColor: '#4CAF50', borderRadius: 20, padding: 10 },
  sendIcon: { color: 'white', fontSize: 18 },
  voiceBtn: { backgroundColor: '#FF5722', borderRadius: 20, padding: 10 },
  voiceIcon: { color: 'white', fontSize: 18 },
});
