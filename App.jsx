import "./global.css";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AuthProvider } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";
import RootNavigator from "@/navigation/RootNavigator";
import { useFonts } from "expo-font";

export default function App() {
  const [fontsLoaded] = useFonts({
    Tajawal: require("@expo-google-fonts/tajawal/Tajawal_400Regular.ttf"),
    TajawalMedium: require("@expo-google-fonts/tajawal/Tajawal_500Medium.ttf"),
    TajawalBold: require("@expo-google-fonts/tajawal/Tajawal_700Bold.ttf"),
  });

  return (
    <SafeAreaProvider>
      <AuthProvider>
        <CartProvider>
          <RootNavigator />
        </CartProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
