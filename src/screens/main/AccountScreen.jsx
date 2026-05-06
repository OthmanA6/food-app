import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Alert,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "@/context/AuthContext";

const AccountScreen = () => {
  const [image, setImage] = useState(null);
  const { user, logout } = useAuth();

  useEffect(() => {
    loadProfileImage();
  }, []);

  const loadProfileImage = async () => {
    try {
      const savedImage = await AsyncStorage.getItem("profileImage");
      if (savedImage) {
        setImage(savedImage);
      }
    } catch (error) {
      console.error("Error loading profile image:", error);
    }
  };

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      const imageUri = result.assets[0].uri;
      setImage(imageUri);
      try {
        await AsyncStorage.setItem("profileImage", imageUri);
      } catch (error) {
        console.error("Error saving profile image:", error);
      }
    }
  };

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      { text: "Logout", style: "destructive", onPress: logout },
    ]);
  };

  return (
    <View className="flex-1 bg-white items-center pt-24">
      <View className="relative mb-6">
        <View className="w-32 h-32 rounded-full bg-rose-50 items-center justify-center overflow-hidden border-4 border-rose-100 shadow-lg shadow-rose-100">
          {image ? (
            <Image source={{ uri: image }} className="w-full h-full" />
          ) : (
            <Ionicons name="person" size={60} color="#e11d48" />
          )}
        </View>
        <TouchableOpacity
          onPress={pickImage}
          className="absolute bottom-0 right-0 bg-rose-500 p-2.5 rounded-full border-4 border-white shadow-sm"
        >
          <Ionicons name="camera" size={20} color="white" />
        </TouchableOpacity>
      </View>

      <Text className="text-2xl font-bold text-gray-900 mb-1">{user?.name || "Othman"}</Text>
      <Text className="text-gray-500 font-sans mb-8">{user?.email || "othman@example.com"}</Text>

      <View className="w-full px-6">
        <Text className="text-lg font-bold text-gray-900 mb-4">Settings</Text>

        <TouchableOpacity className="flex-row items-center bg-gray-50 p-4 rounded-3xl mb-3 border border-gray-100">
          <View className="w-10 h-10 rounded-full bg-white items-center justify-center shadow-sm">
            <Ionicons name="person-outline" size={20} color="#4b5563" />
          </View>
          <Text className="flex-1 ml-4 text-base font-bold text-gray-800">Edit Profile</Text>
          <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
        </TouchableOpacity>

        <TouchableOpacity className="flex-row items-center bg-gray-50 p-4 rounded-3xl mb-3 border border-gray-100">
          <View className="w-10 h-10 rounded-full bg-white items-center justify-center shadow-sm">
            <Ionicons name="notifications-outline" size={20} color="#4b5563" />
          </View>
          <Text className="flex-1 ml-4 text-base font-bold text-gray-800">Notifications</Text>
          <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
        </TouchableOpacity>

        <TouchableOpacity 
          onPress={handleLogout}
          className="flex-row items-center bg-rose-50 p-4 rounded-3xl mt-4 border border-rose-100"
        >
          <View className="w-10 h-10 rounded-full bg-white items-center justify-center shadow-sm">
            <Ionicons name="log-out-outline" size={20} color="#e11d48" />
          </View>
          <Text className="flex-1 ml-4 text-base font-bold text-rose-500">Logout</Text>
          <Ionicons name="chevron-forward" size={20} color="#fda4af" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default AccountScreen;
