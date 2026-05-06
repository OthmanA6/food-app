import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useRoute } from "@react-navigation/native";
import { useCart } from "@/context/CartContext";

const { width } = Dimensions.get("window");

const FoodDetailsScreen = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const { mealId } = route.params;
  const { addToCart } = useCart();

  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMealDetails();
  }, [mealId]);

  const fetchMealDetails = async () => {
    try {
      const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`
      );
      const data = await response.json();
      setMeal(data.meals[0]);
    } catch (error) {
      console.error("Error fetching meal details:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (meal) {
      addToCart({
        id: meal.idMeal,
        name: meal.strMeal,
        price: 15.00, // Hardcoded for mockup as API doesn't return price
        image: meal.strMealThumb,
      });
      navigation.goBack(); // Or navigate to Cart
    }
  };

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center bg-white">
        <ActivityIndicator size="large" color="#e11d48" />
      </View>
    );
  }

  if (!meal) {
    return (
      <View className="flex-1 justify-center items-center bg-white">
        <Text className="font-sans text-gray-500">Meal not found</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-white">
      <ScrollView showsVerticalScrollIndicator={false} className="flex-1 pb-24">
        {/* Banner Image */}
        <View className="relative">
          <Image
            source={{ uri: meal.strMealThumb }}
            style={{ width: width, height: width }}
            className="rounded-b-[40px]"
          />

          {/* Back Button */}
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            className="absolute top-14 left-6 bg-white/90 p-3 rounded-full shadow-sm"
          >
            <Ionicons name="chevron-back" size={24} color="#1f2937" />
          </TouchableOpacity>

          {/* Heart Button */}
          <TouchableOpacity
            className="absolute top-14 right-6 bg-white/90 p-3 rounded-full shadow-sm"
          >
            <Ionicons name="heart-outline" size={24} color="#e11d48" />
          </TouchableOpacity>
        </View>

        <View className="px-6 py-8">
          {/* Category & Region */}
          <View className="flex-row items-center mb-4">
            <View className="bg-rose-50 px-4 py-2 rounded-full mr-3">
              <Text className="text-rose-600 font-bold text-xs uppercase tracking-wider">
                {meal.strCategory}
              </Text>
            </View>
            <View className="bg-gray-50 px-4 py-2 rounded-full">
              <Text className="text-gray-600 font-bold text-xs uppercase tracking-wider">
                {meal.strArea}
              </Text>
            </View>
          </View>

          {/* Title and Price */}
          <View className="flex-row justify-between items-start mb-6">
            <Text className="text-3xl font-bold text-gray-900 flex-1 mr-4 leading-10">
              {meal.strMeal}
            </Text>
            <Text className="text-3xl font-bold text-rose-500">$15.00</Text>
          </View>

          <Text className="text-lg font-bold text-gray-900 mb-2">Instructions</Text>
          <Text className="text-gray-600 font-sans text-base leading-7">
            {meal.strInstructions}
          </Text>
        </View>
      </ScrollView>

      {/* Floating Add to Cart Button */}
      <View className="absolute bottom-8 left-0 right-0 px-6 bg-white pt-4 pb-2">
        <TouchableOpacity
          onPress={handleAddToCart}
          activeOpacity={0.8}
          className="bg-rose-500 h-16 rounded-3xl flex-row justify-center items-center shadow-lg shadow-rose-200"
        >
          <Ionicons name="cart" size={24} color="white" />
          <Text className="text-white text-lg font-bold ml-2">Add to Cart</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default FoodDetailsScreen;
