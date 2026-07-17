import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { Link } from 'expo-router';

export default function SignUp() {

const [name, setName] = useState('');
const [phone, setPhone] = useState('');
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');
const [confirmPassword, setConfirmPassword] = useState('')

const handleSignUp = () => {
  if (name.trim() === '') {
    alert('Name is required.');
    return;
  }

  if (phone.trim() === '') {
    alert('Phone number is required.');
    return;
  }

  if (email.trim() === '') {
    alert('Email is required.');
    return;
  }

  if (password.trim() === '') {
    alert('Password is required.');
    return;
  }

  if (confirmPassword.trim() === '') {
    alert('Please confirm your password.');
    return;
  }

  if (password !== confirmPassword) {
    alert('Passwords do not match.');
    return;
  }

  alert('Account created successfully!');
};

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Food Delivery</Text>
      <Text style={styles.subtitle}>Create your account</Text>

      <View style={styles.form}>

       <TextInput
       placeholder="Enter your name"
       style={styles.input}
       value={name}
       onChangeText={setName}
       />

        <TextInput
        placeholder="Enter phone number"
        keyboardType="phone-pad"
        style={styles.input}
        value={phone}
        onChangeText={setPhone}
       />

        <TextInput
        placeholder="Enter email"
        keyboardType="email-address"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
       />

        <TextInput
        placeholder="Password"
        secureTextEntry
        style={styles.input}
        value={password}
        onChangeText={setPassword}
        />

        <TextInput
        placeholder="Confirm password"
        secureTextEntry
        style={styles.input}
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        />

        <TouchableOpacity
        style={styles.button}
        onPress={handleSignUp}
        >
          <Text style={styles.buttonText}>Sign Up</Text>
        </TouchableOpacity>

        <Link href="/">
          <Text style={styles.link}>
            Already have an account? Sign In
          </Text>
        </Link>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f55e07",
    justifyContent: "center",
    padding: 5,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#d1e70f",
    textAlign: "center",
  },

  subtitle: {
    textAlign: "center",
    marginBottom: 25,
    color: "#555",
    fontSize: 17,
  },

  form: {
    backgroundColor: "#f7f1f1",
    padding: 10,
    borderRadius: 15,
    elevation: 5,
  },

  label: {
    marginTop: 10,
    color: "#f3dc0b",
    fontWeight: "600",
  },

  input: {
    borderWidth: 1,
    borderColor: "#f3b406",
    borderRadius: 10,
    padding: 12,
    marginTop: 5,
    marginBottom: 15,
  },

  button: {
    backgroundColor: "#2E7D32",
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 18,
  },

  link: {
    textAlign: "center",
    color: "#1565C0",
    marginTop: 20,
    fontWeight: "bold",
  },
});