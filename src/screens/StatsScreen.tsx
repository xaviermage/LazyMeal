import { View, Text, TouchableOpacity, FlatList } from "react-native";
import { useState } from "react";
import { meals } from "../data/meals";
import MealCard from "../components/MealCard";

export default function StatsScreen({ navigation }: any) {

  const [selected, setSelected] = useState<string | null>(null);

  const chickenMeals = meals.filter(m =>
    m.name?.toLowerCase().includes("chicken")
  );

  const eggMeals = meals.filter(m =>
    m.name?.toLowerCase().includes("egg")
  );

  const quickMeals = meals.filter(m =>
    m.time === "15 mins"
  );

  const categories = [
    {
      id: "all",
      label: "Total Meals",
      icon: "🍽",
      value: meals.length,
      color: "#000",
      data: meals
    },
    {
      id: "chicken",
      label: "Chicken",
      icon: "🍗",
      value: chickenMeals.length,
      color: "#ff9800",
      data: chickenMeals
    },
    {
      id: "egg",
      label: "Egg",
      icon: "🥚",
      value: eggMeals.length,
      color: "#4caf50",
      data: eggMeals
    },
    {
      id: "quick",
      label: "Quick",
      icon: "⚡",
      value: quickMeals.length,
      color: "#2196f3",
      data: quickMeals
    }
  ];

  const selectedData =
    categories.find(c => c.id === selected)?.data || [];

  return (
    <View style={{ flex: 1, backgroundColor: "#f5f5f5", padding: 15 }}>

      {/* TITLE */}
      <Text style={{ fontSize: 22, fontWeight: "bold" }}>
        📊 Meal Analytics
      </Text>

      <Text style={{ color: "#666", marginBottom: 15 }}>
        Tap a category to explore meals
      </Text>

      {/* GRID CARDS (2 DIMENSIONAL LAYOUT) */}
      <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" }}>

        {categories.map((item) => (
          <TouchableOpacity
            key={item.id}
            onPress={() => setSelected(item.id)}
            style={{
              width: "48%",
              backgroundColor: selected === item.id ? "#ddd" : "white",
              padding: 15,
              borderRadius: 14,
              marginBottom: 12,
              borderLeftWidth: 5,
              borderLeftColor: item.color
            }}
          >

            <Text style={{ fontSize: 18 }}>
              {item.icon} {item.label}
            </Text>

            <Text style={{ fontSize: 24, fontWeight: "bold", marginTop: 8 }}>
              {item.value}
            </Text>

          </TouchableOpacity>
        ))}

      </View>

      {/* DETAIL PANEL (ONLY WHEN CLICKED) */}
      {selected && (
        <View style={{ marginTop: 10, flex: 1 }}>

          <Text style={{ fontSize: 18, fontWeight: "bold", marginBottom: 10 }}>
            🔎 Results
          </Text>

          <FlatList
            data={selectedData}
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
      )}

    </View>
  );
}