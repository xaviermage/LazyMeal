import { View, Text, TextInput, FlatList } from "react-native";
import { useState, useContext } from "react";
import { meals } from "../data/meals";
import MealCard from "../components/MealCard";
import { ThemeContext } from "../context/ThemeContext";

export default function SearchScreen({ navigation }: any) {
  const [query, setQuery] = useState("");
  const theme = useContext(ThemeContext);

  if (!theme) return null;

  const { dark } = theme;

  const filtered = meals.filter((m) =>
    m.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <View style={{ flex: 1, backgroundColor: dark ? "#111" : "#fff" }}>
      
      {/* HEADER */}
      <View style={{ padding: 50,  }}>
        <Text style={{ padding: 50, fontSize: 20, fontWeight: "bold", color: dark ? "#fff" : "#000" }}>
     🔍 Search Meals
        </Text>

        <TextInput
          placeholder="Search..."  
          placeholderTextColor="#888"
          value={query}
          onChangeText={setQuery}
          style={{
            marginBottom: 50,
            padding: 10,
            borderRadius: 8,
            backgroundColor: dark ? "#222" : "#eee",
            color: dark ? "#fff" : "#000"
          }}
        />
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MealCard
            meal={item}
            onPress={() => navigation.navigate("Recipe", { meal: item })}
          />
        )}
      />
    </View>
  );
}