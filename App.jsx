import "./global.css";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AuthProvider } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";
import RootNavigator from "@/navigation/RootNavigator";
import { 
  useFonts,
  Tajawal_400Regular,
  Tajawal_500Medium,
  Tajawal_700Bold 
} from "@expo-google-fonts/tajawal";

export default function App() {
  const [fontsLoaded] = useFonts({
    Tajawal: Tajawal_400Regular,
    TajawalMedium: Tajawal_500Medium,
    TajawalBold: Tajawal_700Bold,
  });

  if (!fontsLoaded) {
    return null; // Or a loading spinner
  }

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
