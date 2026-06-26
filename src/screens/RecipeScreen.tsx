import { View, Text, Image, ScrollView, TouchableOpacity } from "react-native";
import { useFavorites } from "../context/FavoritesContext";

export default function RecipeScreen({ route }: any) {
  const { meal } = route.params;

  const { addFavorite, removeFavorite, isFavorite } = useFavorites();

  const saved = isFavorite(meal.id);

  return (
    <ScrollView style={{ flex: 1 }}>
      <Image source={{ uri: meal.image }} style={{ height: 250, width: "100%" }} />

      <View style={{ padding: 15 }}>
        <Text style={{ fontSize: 26, fontWeight: "bold" }}>
          {meal.name}
        </Text>

        {/* FAVORITE BUTTON */}
        <TouchableOpacity
          onPress={() =>
            saved ? removeFavorite(meal.id) : addFavorite(meal)
          }
          style={{
            backgroundColor: saved ? "#333" : "red",
            padding: 10,
            borderRadius: 10,
            marginTop: 10
          }}
        >
          <Text style={{ color: "white", textAlign: "center" }}>
            {saved ? "🗑 Remove from Favorites" : "❤️ Add to Favorites"}
          </Text>
        </TouchableOpacity>

        <Text style={{ marginTop: 15 }}>
          🧂 Ingredients: {meal.ingredients.join(", ")}
        </Text>

        <Text style={{ marginTop: 10 }}>
          👨‍🍳 Steps:ikaw nay bahala unsaon nmo na!
        </Text>

        {(meal.steps || []).map((step: string, i: number) => (
          <Text key={i}>• {step}</Text>
        ))}
      </View>
    </ScrollView>
  );
}