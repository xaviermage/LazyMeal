import { View, Text, FlatList } from "react-native";
import { useFavorites } from "../context/FavoritesContext";
import MealCard from "../components/MealCard";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function FavoritesScreen({ navigation }: any) {
  const { favorites } = useFavorites();
  const theme = useContext(ThemeContext);

  if (!theme) return null;

  const { dark } = theme;

  return (
    <View style={{ flex: 1, backgroundColor: dark ? "#111" : "#fff" }}>

      {/* HEADER */}
      <View style={{ padding: 50, marginLeft: -40 }}>
        <Text style={{ fontSize: 20, fontWeight: "bold", color: dark ? "#fff" : "#000" }}>
          ❤️ Favorites
        </Text>
      </View>

      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MealCard
            meal={item}
            onPress={() =>
              navigation.navigate("Recipe", { meal: item })
            }
          />
        )}
      />
    </View>
  );
}