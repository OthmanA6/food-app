import React from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useCart } from "@/context/CartContext";

const CartScreen = () => {
  const { cart: cartItems, updateQuantity, removeFromCart, clearCart, cartTotal } = useCart();

  const handleClearCart = () => {
    Alert.alert("Clear Cart", "Are you sure you want to remove all items?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Clear",
        style: "destructive",
        onPress: clearCart,
      },
    ]);
  };

  const renderItem = ({ item }) => (
    <View className="flex-row bg-white mx-6 mb-4 p-4 rounded-3xl shadow-sm items-center border border-gray-100">
      <Image
        source={{ uri: item.image }}
        className="w-24 h-24 rounded-2xl"
      />
      <View className="flex-1 ml-4 justify-between h-24 py-1">
        <View>
           <Text className="text-base font-bold text-gray-900 leading-5" numberOfLines={2}>
             {item.name}
           </Text>
           <Text className="text-rose-500 font-bold text-lg mt-1">${item.price.toFixed(2)}</Text>
        </View>
        
        <View className="flex-row items-center mt-2">
            <TouchableOpacity 
              onPress={() => updateQuantity(item.id, item.quantity - 1)}
              className="w-8 h-8 rounded-full bg-rose-50 items-center justify-center border border-rose-100"
            >
              <Ionicons name="remove" size={18} color="#e11d48" />
            </TouchableOpacity>
            <Text className="mx-4 font-bold text-lg text-gray-800">{item.quantity}</Text>
            <TouchableOpacity 
              onPress={() => updateQuantity(item.id, item.quantity + 1)}
              className="w-8 h-8 rounded-full bg-rose-500 items-center justify-center shadow-sm shadow-rose-200"
            >
              <Ionicons name="add" size={18} color="white" />
            </TouchableOpacity>
        </View>
      </View>
      
      <TouchableOpacity
        onPress={() => removeFromCart(item.id)}
        className="absolute top-4 right-4 p-2 bg-gray-50 rounded-full"
      >
        <Ionicons name="trash-outline" size={18} color="#9ca3af" />
      </TouchableOpacity>
    </View>
  );

  return (
    <View className="flex-1 bg-white pt-14">
      <View className="flex-row justify-between items-center px-6 mb-6">
        <View>
          <Text className="text-3xl font-bold text-gray-900">My Cart</Text>
          <Text className="text-gray-500 font-sans mt-1">{cartItems.length} items</Text>
        </View>
        {cartItems.length > 0 && (
          <TouchableOpacity onPress={handleClearCart}>
            <Text className="text-rose-500 font-bold">Clear All</Text>
          </TouchableOpacity>
        )}
      </View>

      <FlatList
        data={cartItems}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 150 }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View className="flex-1 justify-center items-center mt-32">
            <View className="w-40 h-40 bg-rose-50 rounded-full items-center justify-center mb-6 border border-rose-100">
               <Ionicons name="cart-outline" size={80} color="#fda4af" />
            </View>
            <Text className="text-2xl font-bold text-gray-900">Your cart is empty</Text>
            <Text className="text-gray-500 font-sans mt-2 text-base">Looks like you haven't added anything yet</Text>
          </View>
        }
      />

      {cartItems.length > 0 && (
        <View className="absolute bottom-0 w-full bg-white p-6 rounded-t-[40px] shadow-[0_-10px_40px_rgba(0,0,0,0.05)] border-t border-gray-50">
          <View className="flex-row justify-between items-center mb-6">
            <View>
               <Text className="text-gray-500 font-sans text-sm">Total Payment</Text>
               <Text className="text-2xl font-bold text-gray-900 mt-1">${cartTotal.toFixed(2)}</Text>
            </View>
            <TouchableOpacity className="bg-rose-500 px-8 py-4 rounded-full shadow-lg shadow-rose-200">
              <Text className="text-white text-lg font-bold">Checkout</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
};

export default CartScreen;
