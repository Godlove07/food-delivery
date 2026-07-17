import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Pressable,
} from 'react-native';
import { Link, useRouter } from 'expo-router';

export default function SignIn() {
  const router = useRouter();

  // Store input values
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');

  // Validate fields
  const handleSignIn = () => {
    if (
      email.trim() === '' ||
      password.trim() === '' ||
      phone.trim() === ''
    ) {
      alert('Please fill in all fields.');
      return;
    }

    alert('Logged in successfully');

    // Navigate to another screen if needed
    // router.push('/home');
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Food Delivery</Text>
      <Text style={styles.subtitle}>Sign in to continue</Text>

      <View style={styles.form}>

        
        <Text style={styles.label}>Email</Text>
        <TextInput
          placeholder="Enter your email"
          keyboardType="email-address"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
       />

        <Text style={styles.label}>Password</Text>
        <TextInput
          placeholder="Enter your password"
          secureTextEntry
          style={styles.input}
          value={password}
          onChangeText={setPassword}
        />

        <Text style={styles.label}>Phone Number</Text>
        <TextInput
          placeholder="Enter phone number"
          keyboardType="phone-pad"
          style={styles.input}
          value={phone}
          onChangeText={setPhone}
       />

        <TouchableOpacity
          style={styles.button}
          onPress={handleSignIn}
        >
          <Text style={styles.buttonText}>Sign In</Text>
        </TouchableOpacity>

        <Link href="/sign" asChild>
          <Pressable>
            <Text style={styles.link}>
              Dont have an account? Sign Up
            </Text>
          </Pressable>
        </Link>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f54f0e",
    justifyContent: "center",
    padding: 10,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#e5e909",
    textAlign: "center",
    marginBottom: 10,
  },

  subtitle: {
    textAlign: "center",
    color: "#444",
    fontSize: 17,
    marginBottom: 30,
  },

  form: {
    backgroundColor: "#fff",
    padding: 5,
    borderRadius: 15,
    elevation: 5,
  },

  label: {
    fontWeight: "600",
    marginTop: 10,
    color: "#e6ae15",
  },

  input: {
    borderWidth: 1,
    borderColor: "#e7650f",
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

