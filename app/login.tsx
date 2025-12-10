import { Colors } from "@/constants/Color";
import { db } from "@/lib/db";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const Login = () => {
  const [sentEmail, setSentEmail] = useState("");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");

  const handleSubmit = async () => {
    const data = await db.auth.sendMagicCode({ email });
    if (data.sent) {
      setSentEmail(`Email sent to ${email} - Check Your Inbox!`);
    }
  };

  const handleVerifyCode = async () => {
    const data = await db.auth.signInWithMagicCode({ email, code });
    console.log(data);
  };
  return (
    <View style={styles.container}>
      {sentEmail ? (
        <>
          <Text style={styles.sendEmailText}>
            A verification code has been sent to your email
          </Text>
          <TextInput
            style={styles.input}
            value={code}
            onChangeText={setCode}
            placeholder="Code"
            returnKeyType="done"
            onSubmitEditing={handleVerifyCode}
          />

          <TouchableOpacity onPress={handleVerifyCode} style={styles.button}>
            <Text style={styles.buttonText}>Verify Code</Text>
          </TouchableOpacity>
        </>
      ) : (
        <KeyboardAvoidingView
          style={styles.container}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
          <Text style={styles.title}>Login</Text>
          <Text style={styles.text}>
            Enter your email,and we&apos;ll send you a verification code
            {"\n"}
            We'll create an account for you too if you don&apo;t already have
            one
          </Text>

          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            placeholder="Email"
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="email"
            keyboardType="email-address"
            returnKeyType="done"
            onSubmitEditing={handleSubmit}
          />

          <TouchableOpacity onPress={handleSubmit} style={styles.button}>
            <Text style={styles.buttonText}>Send Verification Email</Text>
          </TouchableOpacity>
        </KeyboardAvoidingView>
      )}
    </View>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginVertical: 8,
  },
  text: {
    fontSize: 14,
    textAlign: "center",
    marginHorizontal: 16,
    marginVertical: 8,
  },
  input: {
    width: "75%",
    height: 44,
    backgroundColor: "white",
    borderColor: "#f0f0f0",
    borderWidth: 1,
    borderRadius: 6,
    marginVertical: 16,
    padding: 8,
  },
  button: {
    backgroundColor: Colors.primary,
    padding: 12,
    borderRadius: 6,
  },
  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },
  sendEmailText: {
    textAlign: "center",
    fontSize: 16,
    marginHorizontal: 14,
    marginVertical: 8,
  },
});
