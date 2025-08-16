
import React, { useState } from 'react';
import {View, Text, TextInput, Button, StyleSheet, KeyboardAvoidingView, Platform} from 'react-native';


export default function App() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

 
  const users = [
    { username: 'admin', password: '1234' },
    { username: 'superAdmin', password: 'super1234' },
    { username: 'user2', password: 'pass2' },
  ];

  const handleLogin = () => {
    if (username.trim().length === 0 || password.trim().length === 0) {
      setMessage('❌ Please enter both username and password.');
      return;
    }

    const foundUser = users.find(
      (user) => user.username === username && user.password === password
    );

    if (foundUser) {
      setMessage(`✅ Login successful! Welcome, ${foundUser.username}.`);
    } else {
      setMessage('❌ Invalid credentials. Try again.');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior='height'
    >
      <Text style={styles.title}>Welcome, please log in</Text>

      <TextInput
        style={styles.input}
        placeholder="Username"
        placeholderTextColor="#666"
        value={username}
        onChangeText={setUsername}
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        placeholderTextColor="#666"
        value={password}
        onChangeText={setPassword}
        secureTextEntry={true}
      />

      <View style={styles.buttonContainer}>
        <Button title="Login" onPress={handleLogin} />
      </View>

      {message.length > 0 && (
        <Text
          style={[
            styles.message,
            message.includes('successful') ? styles.success : styles.error,
          ]}
        >
          {message}
        </Text>
      )}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f2f2f2',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
  },
  input: {
    width: '80%',
    padding: 10,
    marginVertical: 8,
    borderColor: '#999',
    borderWidth: 1,
    borderRadius: 5,
    backgroundColor: '#fff',
  },
  buttonContainer: {
    width: '80%',
    marginTop: 15,
  },
  message: {
    marginTop: 20,
    textAlign: 'center',
    fontSize: 16,
  },
  success: {
    color: 'green',
  },
  error: {
    color: 'red',
  },
});



