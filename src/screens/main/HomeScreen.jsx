import React, { useState } from "react";
import { View, Text, ScrollView, Image, TouchableOpacity, TextInput, FlatList } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const CATEGORIES = [
  { id: "1", name: "All", icon: "fast-food" },
  { id: "2", name: "Burger", icon: "restaurant" },
  { id: "3", name: "Pizza", icon: "pizza" },
  { id: "4", name: "Dessert", icon: "ice-cream" },
];

const FOOD_ITEMS = [
  {
    id: "52771",
    name: "Spicy Arrabiata Penne",
    image: "https://www.themealdb.com/images/media/meals/ustsqw1468250014.jpg",
    price: 12.50,
    rating: 4.8,
    reviews: 120,
    category: "Pasta"
  },
  {
    id: "52956",
    name: "Chicken Handi",
    image: "https://www.themealdb.com/images/media/meals/1529444830.jpg",
    price: 15.00,
    rating: 4.5,
    reviews: 85,
    category: "Chicken"
  }
];

export default function HomeScreen({ navigation }) {
  const [activeCategory, setActiveCategory] = useState("1");

  return (
    <View className="flex-1 bg-white">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="px-6 pt-14 pb-4 flex-row justify-between items-center bg-white">
          <View>
            <Text className="text-gray-500 text-sm font-sans">Deliver to</Text>
            <View className="flex-row items-center mt-1">
              <Ionicons name="location" size={16} color="#e11d48" />
              <Text className="text-lg font-bold text-gray-900 ml-1">New York, USA</Text>
            </View>
          </View>
          <TouchableOpacity 
            onPress={() => navigation.navigate("Account")}
            className="w-12 h-12 rounded-full bg-rose-50 items-center justify-center"
          >
            <Ionicons name="person" size={20} color="#e11d48" />
          </TouchableOpacity>
        </View>

        {/* Search */}
        <View className="px-6 mt-2">
          <View className="flex-row items-center bg-gray-50 rounded-2xl px-4 py-3">
            <Ionicons name="search" size={20} color="#9ca3af" />
            <TextInput 
              placeholder="Search for food, restaurant..."
              placeholderTextColor="#9ca3af"
              className="flex-1 ml-3 text-base font-sans text-gray-800"
            />
            <TouchableOpacity className="bg-rose-500 p-2 rounded-xl">
              <Ionicons name="options" size={20} color="white" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Categories */}
        <View className="mt-8 px-6">
          <Text className="text-xl font-bold text-gray-900 mb-4">Categories</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <TouchableOpacity
                  key={cat.id}
                  onPress={() => setActiveCategory(cat.id)}
                  className={`flex-row items-center px-4 py-2 rounded-full mr-3 ${isActive ? 'bg-rose-500' : 'bg-gray-50'}`}
                >
                  <View className={`w-8 h-8 rounded-full items-center justify-center ${isActive ? 'bg-white/20' : 'bg-white'}`}>
                    <Ionicons name={cat.icon} size={16} color={isActive ? "white" : "#e11d48"} />
                  </View>
                  <Text className={`ml-2 font-medium ${isActive ? 'text-white' : 'text-gray-700'}`}>
                    {cat.name}
                  </Text>
                </TouchableOpacity>
              )
            })}
          </ScrollView>
        </View>

        {/* Popular Items */}
        <View className="mt-8 px-6 mb-20">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-xl font-bold text-gray-900">Popular Now</Text>
            <TouchableOpacity>
              <Text className="text-rose-500 font-medium text-sm">See All</Text>
            </TouchableOpacity>
          </View>

          {FOOD_ITEMS.map((item) => (
            <TouchableOpacity 
              key={item.id}
              onPress={() => navigation.navigate("FoodDetails", { mealId: item.id })}
              className="bg-white rounded-3xl overflow-hidden flex-row p-3 items-center mb-4 border border-gray-100"
            >
              <Image 
                source={{ uri: item.image }}
                className="w-24 h-24 rounded-2xl"
              />
              <View className="flex-1 ml-4 justify-between py-1">
                <Text className="text-base font-bold text-gray-900" numberOfLines={1}>{item.name}</Text>
                <Text className="text-gray-500 text-sm font-medium mt-1">{item.category}</Text>
                <View className="flex-row items-center mt-2">
                  <Ionicons name="star" size={14} color="#fbbf24" />
                  <Text className="ml-1 text-gray-600 text-sm font-medium">{item.rating}</Text>
                  <Text className="ml-1 text-gray-400 text-xs">({item.reviews})</Text>
                </View>
              </View>
              <Text className="text-rose-500 font-bold text-lg ml-2">${item.price.toFixed(2)}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}
