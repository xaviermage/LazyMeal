import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  SafeAreaView
} from "react-native";

import { meals } from "../data/meals";
import MealCard from "../components/MealCard";
import { useContext, useState } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function HomeScreen({ navigation }: any) {
  const [loading] = useState(false);
  const theme = useContext(ThemeContext);

  if (!theme) return null;

  const { dark, toggleTheme } = theme;

  const generateMeal = () => {
    const randomMeal = meals[Math.floor(Math.random() * meals.length)];
    navigation.navigate("Recipe", { meal: randomMeal });
  };

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: dark ? "#111" : "#fff"
      }}
    >
      {/* HEADER (FIXED, ALWAYS VISIBLE) */}
      <View
        style={{
          paddingHorizontal: 15,
          paddingTop: 10,
          paddingBottom: 5
        }}
      >
        <Text
          style={{
            fontSize: 20,
            fontWeight: "bold",
            color: dark ? "#fff" : "#000"
          }}
        >
          🍽 LazyMeal
        </Text>

        <Text
          style={{
            fontSize: 12,
            color: dark ? "#aaa" : "#666"
          }}
        >
          Smart meals for lazy students
        </Text>
      </View>

      {/* BUTTONS ROW (MINIMIZED) */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          paddingHorizontal: 15,
          marginBottom: 10
        }}
      >
        <TouchableOpacity
          onPress={generateMeal}
          style={{
            backgroundColor: "black",
            paddingVertical: 8,
            paddingHorizontal: 12,
            borderRadius: 8
          }}
        >
          <Text style={{ color: "white", fontSize: 12 }}>
            🎲 Random
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={toggleTheme}
          style={{
            backgroundColor: dark ? "#fff" : "#000",
            paddingVertical: 8,
            paddingHorizontal: 12,
            borderRadius: 8
          }}
        >
          <Text style={{ color: dark ? "#000" : "#fff", fontSize: 12 }}>
            {dark ? "🌞 Light" : "🌙 Dark"}
          </Text>
        </TouchableOpacity>
      </View>

      {/* LOADING */}
      {loading && <ActivityIndicator size="small" />}

      {/* MEALS LIST (TAKES REST OF SCREEN ONLY) */}
      <FlatList
        data={meals}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{
          paddingHorizontal: 10,
          paddingBottom: 20
        }}
        renderItem={({ item }) => (
          <MealCard
            meal={item}
            onPress={() =>
              navigation.navigate("Recipe", { meal: item })
            }
          />
        )}
      />
    </SafeAreaView>
  );
}