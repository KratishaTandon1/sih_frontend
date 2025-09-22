import { Audio } from 'expo-av';
import { useRouter } from 'expo-router';
import * as Speech from 'expo-speech';
import { useEffect, useRef, useState } from 'react';
import {
    Alert,
    Dimensions,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';

const { width } = Dimensions.get('window');

export default function Chatbot() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: 'नमस्ते! मैं आपका AI सहायक हूं। आवाज़ या टेक्स्ट से सवाल पूछें। 🌾\n\nHello! I\'m your AI assistant. Ask questions via voice or text.',
      sender: 'bot',
      timestamp: new Date().toLocaleTimeString()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [recording, setRecording] = useState(null);
  const scrollViewRef = useRef();
  const router = useRouter();

  // Request permissions on component mount
  useEffect(() => {
    requestPermissions();
  }, []);

  const requestPermissions = async () => {
    try {
      const { status } = await Audio.requestPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Needed', 'Please grant microphone permission for voice features.');
      }
    } catch (error) {
      console.error('Permission error:', error);
    }
  };

  // AI responses for farming questions
  const getAIResponse = (question) => {
    const lowerQuestion = question.toLowerCase();
    
    if (lowerQuestion.includes('weather') || lowerQuestion.includes('मौसम')) {
      return 'आज मौसम अच्छा है। तापमान 28 डिग्री है और हवा 3.5 मीटर प्रति सेकंड है। खेती के लिए बेहतरीन मौसम है।';
    }
    if (lowerQuestion.includes('crop') || lowerQuestion.includes('फसल')) {
      return 'फसल के लिए मिट्टी की जांच जरूरी है। सही समय पर बुआई करें और उर्वरक का संतुलित उपयोग करें।';
    }
    if (lowerQuestion.includes('pest') || lowerQuestion.includes('कीट')) {
      return 'कीटों से बचने के लिए नीम का तेल का उपयोग करें। जैविक कीटनाशक सबसे अच्छा है।';
    }
    if (lowerQuestion.includes('price') || lowerQuestion.includes('भाव')) {
      return 'आज चावल 2100 रुपए क्विंटल, गेहूं 2400 रुपए क्विंटल है। मार्केट सेक्शन में पूरी लिस्ट देखें।';
    }
    if (lowerQuestion.includes('water') || lowerQuestion.includes('पानी')) {
      return 'पानी की बचत के लिए ड्रिप सिस्टम का उपयोग करें। सुबह या शाम को सिंचाई करें।';
    }
    
    return 'यह अच्छा सवाल है। मैं खेती, मौसम, बाजार भाव और कीड़े मकोड़े के बारे में बता सकता हूं।';
  };

  const sendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: inputText,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString()
    };

    setMessages(prev => [...prev, userMessage]);
    const currentInput = inputText;
    setInputText('');

    // Bot response with delay
    setTimeout(() => {
      const botResponse = {
        id: Date.now() + 1,
        text: getAIResponse(currentInput),
        sender: 'bot',
        timestamp: new Date().toLocaleTimeString()
      };

      setMessages(prev => [...prev, botResponse]);
      
      // Speak the response
      speakText(botResponse.text);
    }, 1000);
  };

  const speakText = async (text) => {
    try {
      setIsSpeaking(true);
      
      await Speech.speak(text, {
        language: 'hi-IN',
        pitch: 1.0,
        rate: 0.8,
        onDone: () => setIsSpeaking(false),
        onError: () => setIsSpeaking(false)
      });
    } catch (error) {
      console.error('Speech error:', error);
      setIsSpeaking(false);
    }
  };

  const startRecording = async () => {
    try {
      console.log('Starting recording...');
      setIsRecording(true);
      
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });

      const { recording } = await Audio.Recording.createAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY
      );
      setRecording(recording);
      
    } catch (error) {
      console.error('Recording start error:', error);
      setIsRecording(false);
      Alert.alert('Error', 'Failed to start recording');
    }
  };

  const stopRecording = async () => {
    try {
      console.log('Stopping recording...');
      setIsRecording(false);
      
      if (recording) {
        await recording.stopAndUnloadAsync();
        await Audio.setAudioModeAsync({
          allowsRecordingIOS: false,
        });
        
        // Mock voice-to-text conversion (since we don't have backend)
        const mockQuestions = [
          'आज मौसम कैसा है?',
          'चावल की कीमत क्या है?',
          'कीटों से कैसे बचें?',
          'खाद कब डालना चाहिए?',
          'पानी कब देना चाहिए?'
        ];
        
        const randomQuestion = mockQuestions[Math.floor(Math.random() * mockQuestions.length)];
        
        Alert.alert(
          'Voice Recognized 🎤',
          `Recognized: "${randomQuestion}"`,
          [
            { text: 'Edit', onPress: () => setInputText(randomQuestion) },
            { text: 'Send', onPress: () => {
              setInputText(randomQuestion);
              setTimeout(() => sendMessage(), 500);
            }}
          ]
        );
        
        setRecording(null);
      }
    } catch (error) {
      console.error('Recording stop error:', error);
      setIsRecording(false);
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backButton}>← वापस</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>🤖 AI सहायक</Text>
        <View style={{ width: 60 }} />
      </View>

      {/* Chat Messages */}
      <ScrollView 
        ref={scrollViewRef}
        style={styles.messagesContainer}
        onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
      >
        {messages.map((message, index) => (
          <View
            key={`${message.id}-${index}`}
            style={[
              styles.messageContainer,
              message.sender === 'user' ? styles.userMessage : styles.botMessage
            ]}
          >
            <View
              style={[
                styles.messageBubble,
                message.sender === 'user' ? styles.userBubble : styles.botBubble
              ]}
            >
              <Text
                style={[
                  styles.messageText,
                  message.sender === 'user' ? styles.userText : styles.botText
                ]}
              >
                {message.text}
              </Text>
              <Text style={styles.timestamp}>{message.timestamp}</Text>
              
              {/* Speak button for bot messages */}
              {message.sender === 'bot' && (
                <TouchableOpacity
                  style={styles.speakButton}
                  onPress={() => speakText(message.text)}
                  disabled={isSpeaking}
                >
                  <Text style={styles.speakIcon}>
                    {isSpeaking ? '🔊' : '🔉'}
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        ))}
        
        {isSpeaking && (
          <View style={styles.speakingIndicator}>
            <Text style={styles.speakingText}>🔊 बोल रहा हूं... Speaking...</Text>
          </View>
        )}
      </ScrollView>

      {/* Input Area */}
      <View style={styles.inputContainer}>
        <View style={styles.inputRow}>
          <TextInput
            style={styles.textInput}
            value={inputText}
            onChangeText={setInputText}
            placeholder="यहाँ लिखें या 🎤 दबाएं | Type or press 🎤"
            placeholderTextColor="#999"
            multiline
            maxLength={500}
          />
          
          {/* Voice Button */}
          <TouchableOpacity
            style={[styles.voiceButton, isRecording && styles.recordingButton]}
            onPress={isRecording ? stopRecording : startRecording}
            activeOpacity={0.8}
          >
            <Text style={styles.voiceIcon}>
              {isRecording ? '⏹️' : '🎤'}
            </Text>
          </TouchableOpacity>
          
          {/* Send Button */}
          <TouchableOpacity
            style={[styles.sendButton, !inputText.trim() && styles.sendButtonDisabled]}
            onPress={sendMessage}
            disabled={!inputText.trim()}
          >
            <Text style={styles.sendIcon}>📤</Text>
          </TouchableOpacity>
        </View>
        
        {isRecording && (
          <View style={styles.recordingIndicator}>
            <Text style={styles.recordingText}>🔴 रिकॉर्डिंग... बोलना बंद करके ⏹️ दबाएं</Text>
            <Text style={styles.recordingSubtext}>Recording... Press ⏹️ when done</Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#E91E63',
    paddingTop: 50,
    paddingBottom: 15,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  headerTitle: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  messagesContainer: {
    flex: 1,
    padding: 15,
  },
  messageContainer: {
    marginBottom: 15,
  },
  userMessage: {
    alignItems: 'flex-end',
  },
  botMessage: {
    alignItems: 'flex-start',
  },
  messageBubble: {
    maxWidth: width * 0.8,
    padding: 15,
    borderRadius: 20,
    position: 'relative',
  },
  userBubble: {
    backgroundColor: '#4CAF50',
  },
  botBubble: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  messageText: {
    fontSize: 16,
    lineHeight: 22,
  },
  userText: {
    color: 'white',
  },
  botText: {
    color: '#333',
  },
  timestamp: {
    fontSize: 12,
    color: '#999',
    marginTop: 5,
    alignSelf: 'flex-end',
  },
  speakButton: {
    position: 'absolute',
    top: -10,
    right: -10,
    backgroundColor: '#E91E63',
    borderRadius: 20,
    width: 35,
    height: 35,
    alignItems: 'center',
    justifyContent: 'center',
  },
  speakIcon: {
    fontSize: 16,
  },
  speakingIndicator: {
    alignItems: 'center',
    padding: 10,
  },
  speakingText: {
    color: '#E91E63',
    fontWeight: 'bold',
    fontSize: 14,
  },
  inputContainer: {
    backgroundColor: 'white',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  textInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
    maxHeight: 100,
    marginRight: 10,
    backgroundColor: '#f9f9f9',
  },
  voiceButton: {
    backgroundColor: '#FF9800',
    borderRadius: 25,
    width: 50,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  recordingButton: {
    backgroundColor: '#F44336',
  },
  voiceIcon: {
    fontSize: 22,
  },
  sendButton: {
    backgroundColor: '#4CAF50',
    borderRadius: 25,
    width: 50,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  sendButtonDisabled: {
    backgroundColor: '#ccc',
  },
  sendIcon: {
    fontSize: 20,
  },
  recordingIndicator: {
    alignItems: 'center',
    paddingTop: 10,
  },
  recordingText: {
    color: '#F44336',
    fontSize: 14,
    fontWeight: 'bold',
  },
  recordingSubtext: {
    color: '#666',
    fontSize: 12,
    marginTop: 2,
  },
});
