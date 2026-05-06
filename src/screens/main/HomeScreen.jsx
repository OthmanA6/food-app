import React, { useState, useEffect } from "react";
import { View, Text, ScrollView, Image, TouchableOpacity, TextInput, ActivityIndicator } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function HomeScreen({ navigation }) {
  const [activeCategory, setActiveCategory] = useState("Beef");
  const [categories, setCategories] = useState([]);
  const [meals, setMeals] = useState([]);
  const [loadingMeals, setLoadingMeals] = useState(true);

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    if (activeCategory) {
      fetchMeals(activeCategory);
    }
  }, [activeCategory]);

  const fetchCategories = async () => {
    try {
      const res = await fetch("https://www.themealdb.com/api/json/v1/1/categories.php");
      const data = await res.json();
      setCategories(data.categories || []);
      if (data.categories && data.categories.length > 0) {
        setActiveCategory(data.categories[0].strCategory);
      }
    } catch (err) {
      console.log("Error fetching categories:", err);
    }
  };

  const fetchMeals = async (category) => {
    try {
      setLoadingMeals(true);
      const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`);
      const data = await res.json();
      // limit to 5 items for "Popular Now" section to keep home screen clean
      setMeals((data.meals || []).slice(0, 5));
    } catch (err) {
      console.log("Error fetching meals:", err);
    } finally {
      setLoadingMeals(false);
    }
  };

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
          <View className="flex-row items-center bg-gray-50 rounded-2xl px-4 py-3 border border-gray-100">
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
            {categories.map((cat) => {
              const isActive = activeCategory === cat.strCategory;
              return (
                <TouchableOpacity
                  key={cat.idCategory}
                  onPress={() => setActiveCategory(cat.strCategory)}
                  className={`flex-row items-center px-4 py-2 rounded-full mr-3 ${isActive ? 'bg-rose-500' : 'bg-gray-50 border border-gray-100'}`}
                >
                  <View className={`w-8 h-8 rounded-full items-center justify-center ${isActive ? 'bg-white/20' : 'bg-white'}`}>
                    <Image source={{ uri: cat.strCategoryThumb }} className="w-6 h-6 rounded-full" />
                  </View>
                  <Text className={`ml-2 font-medium ${isActive ? 'text-white' : 'text-gray-700'}`}>
                    {cat.strCategory}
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
            <TouchableOpacity onPress={() => navigation.navigate("Menu")}>
              <Text className="text-rose-500 font-medium text-sm">See All</Text>
            </TouchableOpacity>
          </View>

          {loadingMeals ? (
            <ActivityIndicator size="large" color="#e11d48" className="mt-10" />
          ) : (
            meals.map((item) => (
              <TouchableOpacity 
                key={item.idMeal}
                onPress={() => navigation.navigate("FoodDetails", { mealId: item.idMeal })}
                className="bg-white rounded-3xl overflow-hidden flex-row p-3 items-center mb-4 border border-gray-100 shadow-sm"
              >
                <Image 
                  source={{ uri: item.strMealThumb }}
                  className="w-24 h-24 rounded-2xl"
                />
                <View className="flex-1 ml-4 justify-between py-1">
                  <Text className="text-base font-bold text-gray-900" numberOfLines={1}>{item.strMeal}</Text>
                  <Text className="text-gray-500 text-sm font-medium mt-1">{activeCategory}</Text>
                  <View className="flex-row items-center mt-2">
                    <Ionicons name="star" size={14} color="#fbbf24" />
                    <Text className="ml-1 text-gray-600 text-sm font-medium">4.8</Text>
                    <Text className="ml-1 text-gray-400 text-xs">(120)</Text>
                  </View>
                </View>
                <Text className="text-rose-500 font-bold text-lg ml-2">$15.00</Text>
              </TouchableOpacity>
            ))
          )}
        </View>
      </ScrollView>
    </View>
  );
}
