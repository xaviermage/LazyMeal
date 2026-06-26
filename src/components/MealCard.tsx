import { View, Text, Image, TouchableOpacity } from "react-native";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function MealCard({ meal, onPress }: any) {

  const theme = useContext(ThemeContext);

  // ✅ SAFE CHECK (prevents crash + TS error)
  if (!theme) return null;

  const { dark } = theme;

  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        backgroundColor: dark ? "#222" : "#fff",
        margin: 10,
        borderRadius: 15,
        overflow: "hidden"
      }}
    >
      <Image
        source={{ uri: meal.image }}
        style={{ height: 150 }}
      />

      <View style={{ padding: 10 }}>
        <Text style={{ color: dark ? "#fff" : "#000", fontSize: 18, fontWeight: "bold" }}>
          {meal.name}
        </Text>

        <Text style={{ color: dark ? "#ccc" : "#555" }}>
          {meal.time}
        </Text>
      </View>
    </TouchableOpacity>
  );
}