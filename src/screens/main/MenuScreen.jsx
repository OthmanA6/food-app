import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  Image,
  TextInput,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useCart } from "@/context/CartContext";

const MenuScreen = () => {
  const navigation = useNavigation();
  const { addToCart } = useCart();
  const [meals, setMeals] = useState([]);
  const [filteredMeals, setFilteredMeals] = useState([]);
  const [categories, setCategories] = useState([]);

  const [selectedCategory, setSelectedCategory] = useState("All");

  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const fetchCategories = async () => {
    try {
      const res = await fetch(
        "https://www.themealdb.com/api/json/v1/1/categories.php"
      );
      const data = await res.json();
      setCategories([{ idCategory: "0", strCategory: "All" }, ...data.categories]);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchMeals = async (category) => {
    try {
      setLoading(true);
      let url = `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`;
      if (category === "All") {
        url = `https://www.themealdb.com/api/json/v1/1/search.php?s=`;
      }
      
      const res = await fetch(url);
      const data = await res.json();

      setMeals(data.meals || []);
      setFilteredMeals(data.meals || []);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
    fetchMeals("All");
    setSelectedCategory("All");
  }, []);

  const handleSearch = (text) => {
    setSearch(text);

    const filtered = meals.filter((meal) =>
      meal.strMeal.toLowerCase().includes(text.toLowerCase())
    );

    setFilteredMeals(filtered);
  };

  const handleCategory = (category) => {
    setSelectedCategory(category);
    setSearch("");
    fetchMeals(category);
  };

  const handleAddToCart = (item) => {
    addToCart({
      id: item.idMeal,
      name: item.strMeal,
      price: 15.00, // mock price
      image: item.strMealThumb
    });
  };

  const renderMeal = ({ item }) => (
    <TouchableOpacity 
      activeOpacity={0.9}
      onPress={() => navigation.navigate("FoodDetails", { mealId: item.idMeal })}
      className="bg-white w-[48%] mb-4 rounded-3xl p-3 items-center shadow-sm border border-gray-100"
    >
      <Image
        source={{ uri: item.strMealThumb }}
        className="w-full h-32 rounded-2xl mb-2"
      />
      <Text className="mt-1 font-bold text-center text-gray-900 h-10 leading-5" numberOfLines={2}>
        {item.strMeal}
      </Text>
      <View className="flex-row justify-between items-center w-full mt-3">
        <Text className="text-rose-500 font-bold text-base">$15.00</Text>
        <TouchableOpacity 
          onPress={() => handleAddToCart(item)}
          className="bg-rose-500 w-8 h-8 rounded-full items-center justify-center shadow-sm shadow-rose-200"
        >
          <Ionicons name="add" size={20} color="white" />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  const renderCategory = ({ item }) => (
    <TouchableOpacity
      onPress={() => handleCategory(item.strCategory)}
      className={`px-5 py-2.5 mr-3 rounded-full ${
        selectedCategory === item.strCategory
          ? "bg-rose-500 shadow-md shadow-rose-200"
          : "bg-gray-50 border border-gray-100"
      }`}
    >
      <Text
        className={`${
          selectedCategory === item.strCategory
            ? "text-white font-bold"
            : "text-gray-600 font-medium"
        }`}
      >
        {item.strCategory}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View className="flex-1 bg-white pt-14">
      <View className="px-6 mb-4">
        <Text className="text-3xl font-bold text-gray-900">Delicious Menu</Text>
        <Text className="text-gray-500 font-sans mt-1">Discover the best food around you</Text>
      </View>

      <View className="px-6 mb-2">
        <View className="flex-row items-center bg-gray-50 rounded-2xl px-4 py-3 border border-gray-100">
          <Ionicons name="search-outline" size={20} color="#9ca3af" />
          <TextInput
            placeholder="Search meals..."
            placeholderTextColor="#9ca3af"
            value={search}
            onChangeText={handleSearch}
            className="flex-1 ml-3 text-base font-sans text-gray-800"
          />
        </View>
      </View>

      <View>
        <FlatList
          data={categories}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.idCategory}
          renderItem={renderCategory}
          contentContainerStyle={{ paddingHorizontal: 24, paddingVertical: 16 }}
        />
      </View>

      {loading ? (
        <View className="flex-1 justify-center items-center">
          <ActivityIndicator size="large" color="#e11d48" />
        </View>
      ) : (
        <FlatList
          data={filteredMeals}
          keyExtractor={(item) => item.idMeal}
          renderItem={renderMeal}
          numColumns={2}
          columnWrapperStyle={{
            justifyContent: "space-between",
            paddingHorizontal: 24,
          }}
          contentContainerStyle={{ paddingBottom: 100 }}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View className="items-center mt-20">
              <Ionicons name="fast-food-outline" size={60} color="#e5e7eb" />
              <Text className="text-center mt-4 text-gray-500 font-sans text-lg">
                No meals found
              </Text>
            </View>
          }
        />
      )}
    </View>
  );
};

export default MenuScreen;


