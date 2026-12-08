
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar
} from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <Text style={styles.logo}>ATL TALK AI</Text>

      <Text style={styles.flag}>🇺🇸</Text>

      <Text style={styles.title}>
        Speak American English
      </Text>

      <Text style={styles.subtitle}>
        Learn English. Speak with confidence.
      </Text>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>
          GET STARTED
        </Text>
      </TouchableOpacity>

      <Text style={styles.footer}>
        Learn • Practice • Speak
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#080B1A',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 25
  },
  logo: {
    color: '#A78BFA',
    fontSize: 34,
    fontWeight: 'bold',
    marginBottom: 35
  },
  flag: {
    fontSize: 65,
    marginBottom: 25
  },
  title: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold',
    textAlign: 'center'
  },
  subtitle: {
    color: '#B8B8C8',
    fontSize: 15,
    marginTop: 12,
    textAlign: 'center'
  },
  button: {
    backgroundColor: '#8057F5',
    paddingVertical: 17,
    paddingHorizontal: 55,
    borderRadius: 30,
    marginTop: 40
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16
  },
  footer: {
    color: '#88889A',
    marginTop: 50,
    fontSize: 13
  }
});
    
