import { useState } from "react";
import { View, Text, TouchableOpacity, FlatList } from "react-native";
import { meals } from "../data/meals";

const ingredientsList = [
  "Chicken",
  "Egg",
  "Rice",
  "Garlic",
  "Onion",
  "Cheese"
];

export default function IngredientsScreen({ navigation }: any) {
  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (item: string) => {
    setSelected((prev) =>
      prev.includes(item)
        ? prev.filter((i) => i !== item)
        : [...prev, item]
    );
  };

  const filtered = meals.filter((meal) =>
    selected.every((i) => meal.ingredients.includes(i))
  );

  return (
    <View style={{ flex: 1, padding: 15 }}>
      <Text style={{ fontSize: 20, fontWeight: "bold" }}>
        🧅 Choose Ingredients
      </Text>

      <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
        {ingredientsList.map((item) => (
          <TouchableOpacity
            key={item}
            onPress={() => toggle(item)}
            style={{
              padding: 10,
              margin: 5,
              borderRadius: 20,
              backgroundColor: selected.includes(item)
                ? "tomato"
                : "#eee"
            }}
          >
            <Text style={{ color: selected.includes(item) ? "#fff" : "#000" }}>
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={{ marginTop: 10, fontWeight: "bold" }}>
        Results:
      </Text>

      <FlatList
        data={filtered}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() =>
              navigation.navigate("Recipe", { meal: item })
            }
            style={{ padding: 10, backgroundColor: "#fff", marginTop: 10 }}
          >
            <Text>{item.name}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}