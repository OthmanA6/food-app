import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";
import { useAuth } from "@/context/AuthContext";
import { Ionicons } from "@expo/vector-icons";

export default function LoginScreen() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    login(email, password);
  };

  return (
    <View className="flex-1 justify-center px-6 bg-white">
      <View className="items-center mb-10">
        <View className="w-20 h-20 bg-rose-50 rounded-full items-center justify-center mb-4">
          <Ionicons name="restaurant" size={40} color="#e11d48" />
        </View>
        <Text className="text-3xl font-bold text-gray-900 text-center font-sans">
          Welcome Back
        </Text>
        <Text className="text-gray-500 mt-2 font-sans text-center">
          Login to your account to continue
        </Text>
      </View>

      <View className="bg-gray-50 p-4 rounded-2xl mb-4 flex-row items-center">
        <Ionicons name="mail-outline" size={20} color="#9ca3af" className="mr-3" />
        <TextInput
          placeholder="Email address"
          placeholderTextColor="#9ca3af"
          className="flex-1 ml-3 text-base font-sans text-gray-800"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
        />
      </View>

      <View className="bg-gray-50 p-4 rounded-2xl mb-8 flex-row items-center">
        <Ionicons name="lock-closed-outline" size={20} color="#9ca3af" className="mr-3" />
        <TextInput
          placeholder="Password"
          placeholderTextColor="#9ca3af"
          secureTextEntry
          className="flex-1 ml-3 text-base font-sans text-gray-800"
          value={password}
          onChangeText={setPassword}
        />
      </View>

      <TouchableOpacity
        onPress={handleLogin}
        className="bg-rose-500 py-4 rounded-2xl shadow-lg shadow-rose-200"
      >
        <Text className="text-white text-center font-bold text-lg font-sans">
          Login
        </Text>
      </TouchableOpacity>

      <TouchableOpacity className="mt-6 items-center">
        <Text className="text-gray-600 font-sans">
          Don't have an account? <Text className="text-rose-500 font-bold">Sign up</Text>
        </Text>
      </TouchableOpacity>
    </View>
  );
}
