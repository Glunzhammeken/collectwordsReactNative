import { useState } from "react";
import { FlatList, Pressable, Text, TextInput, View } from "react-native";



export default function Index() {
  const [input, setInput] = useState("");
  const [words, setWords] = useState<string[]>([]);
  const handleAdd = () => {
    if (input.trim() !== "") {
      setWords([...words, input.trim()]);
      setInput("");
    }
  }
  const handleClear = () => {
    setWords([]);
  }
  const handleDelete = (index: number) => {
    const newWords = [...words];
    newWords.splice(index, 1);
    setWords(newWords);
  }
  
  return (
    <View
      style={{
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        
      }}
    >
      <View style={{ flexDirection: "row" }} >
      <TextInput
        style={{
          height: 40,
          borderColor: "gray",
          borderWidth: 1,
          paddingHorizontal: 10,
          width: 200,
        }}
        placeholder="Enter text here"
        value={input}
        onChangeText={setInput}
      >
      </TextInput>
      <Pressable
        onPress={handleAdd}
        style={({ pressed }) => ({
          backgroundColor: pressed ? "lightgray" : "white",
          padding: 10,
          marginLeft: 10,
          borderRadius: 5,
          borderWidth: 1,
          borderColor: "gray",
        })}
      >
        <Text>Add</Text>
      </Pressable>
      <Pressable
        onPress={handleClear}
        style={({ pressed }) => ({
          backgroundColor: pressed ? "lightgray" : "white",
          padding: 10,
          marginLeft: 10,
          borderRadius: 5,
          borderWidth: 1,
          borderColor: "gray",
        })}
      >
        <Text>Clear</Text>
      </Pressable>
      
    </View>
    <FlatList
        data={words}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item, index }) => (
          <View
            style={{
              padding: 10,
              borderBottomWidth: 1,
              borderBottomColor: "gray",
            }}
          >
            <Text>{item}</Text>
            <Pressable
            style={{ marginTop: 5 }}
            onPress={() => handleDelete(index)}>
              <Text style={{ color: "red" }}>Delete</Text>
            </Pressable>
          </View>
        )}
      />
    </View>
    
  );
}
