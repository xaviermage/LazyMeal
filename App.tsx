import { NavigationContainer } from "@react-navigation/native";
import StackNavigator from "./src/navigation/Stack";
import { FavoritesProvider } from "./src/context/FavoritesContext";
import { ThemeProvider } from "./src/context/ThemeContext";

export default function App() {
  return (
    <NavigationContainer>
      <ThemeProvider>
        <FavoritesProvider>
          <StackNavigator />
        </FavoritesProvider>
      </ThemeProvider>
    </NavigationContainer>
  );
}