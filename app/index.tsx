import "../global.css";

import { useState } from "react";
import { FlatList, KeyboardAvoidingView, Pressable, Text, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function App() {
  const [text, setText] = useState("");
  const [items, setItems] = useState([
    { id: 1, text: "Preparar clase de RN", done: false },
    { id: 2, text: "Comprar marcadores", done: true },
  ]);
  const handlePress = () => {
    setItems((prevItem) => [{ id: String(Date.now()), text: text }, ...prevItem]);
    setText("");
  };

  const handleRemove = (id) => {
    const itemsNotRemoved = items.filter((item) => item.id !== id);
    setItems(itemsNotRemoved);
  };
  return (
    <SafeAreaView className="bg-slate-900 flex-1">
      <KeyboardAvoidingView>
        <Text className="text-center text-indigo-300 text-6xl p-3 my-5">To-do List</Text>
        <TextInput
          className="bg-slate-400 rounded-md p-4 mb-2"
          placeholder="Ingrese una tarea"
          onChangeText={(newText) => setText(newText)}
        ></TextInput>
        <Pressable onPress={() => handlePress()}>
          <Text className="text-slate-950 text-3xl bg-amber-300 w-fit mb-5 p-2 text-center mx-auto rounded ">
            Ingresar tarea
          </Text>
        </Pressable>

        <FlatList
          data={items}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <Text
              className="text-indigo-100 text-2xl my-2 text-center "
              onPress={() => handleRemove(item.id)}
            >
              {item.text}
            </Text>
          )}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
//https://appandflow.github.io/react-native-safe-area-context/api/safe-area-view
