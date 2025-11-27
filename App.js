import { useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function App() {
  const [data, setData] = useState([]);
  const [input, setInput] = useState("");
  const [error, setError] = useState("");
  const [edit, setEdit] = useState(-1);
  const handleAdd = () => {
    if (input === "") setError("Task is should not be empty :)");
    else {
      setError("");
      if (edit > -1) {
        // setData(data.map((data,index)=> index ===edit ? input :data ))
        const updatedTask = [...data];
        updatedTask[edit] = input;
        setData(updatedTask);
        setEdit(-1);
      } else {
        setData([...data, input]);
      }

      setInput("");
    }
  };

  const handleDelete = (id) => {
    // const updatedTask = data.filter((d, i) => i !== id);
    const updatedTask = [...data];
    updatedTask.splice(id, 1);
    setData(updatedTask);
  };
  const handleEdit = (id) => {
    setEdit(id);
    setInput(data[id]);
  };
  // const handleSave = () => {

  //   setInput("");
  // };
  const renderItem = ({ item, index }) => {
    return (
      <View style={styles.todo}>
        <Text style={{ fontSize: 18 }}>{item}</Text>
        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.editButton}
            onPress={() => handleEdit(index)}
          >
            <Text style={styles.actionText}>Edit</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => handleDelete(index)}
            style={styles.deleteButton}
          >
            <Text style={styles.actionText}>Delete</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>7Hills App</Text>
      <Text style={styles.title}>My TodoList</Text>
      {/* <View style={{ flexDirection: "row" }}>
        {" "} */}
      <TextInput
        placeholder="Enter a Text"
        style={styles.inputBox}
        value={input}
        onChangeText={setInput}
      ></TextInput>
      <TouchableOpacity style={styles.addButton} onPress={handleAdd}>
        <Text style={styles.addButtonText}>
          {edit > -1 ? "Save Task" : "Add Text"}
        </Text>
      </TouchableOpacity>
      {error && (
        <View style={{ alignItems: "center", marginVertical: 5 }}>
          <Text style={{ color: "red", fontSize: 16 }}>{error}</Text>
        </View>
      )}
      {/* <Button title="Add" onPress={handleAdd}></Button> */}
      {/* </View> */}
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(d, i) => i.toString()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 40,
    marginTop: 40,
  },
  heading: {
    fontSize: 30,
    fontWeight: "bold ",
    marginBottom: 7,
    marginTop: 20,
    color: "green",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 7,
  },
  addButton: {
    backgroundColor: "dodgerblue",
    padding: 8,
    borderRadius: 8,
    marginBottom: 10,
    alignItems: "center",
  },
  editButton: {
    backgroundColor: "dodgerblue",
    padding: 8,
    borderRadius: 8,
    marginBottom: 10,
    alignItems: "center",
  },
  deleteButton: {
    backgroundColor: "red",
    padding: 8,
    borderRadius: 8,
    marginBottom: 10,
    alignItems: "center",
  },
  actionText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 18,
  },
  addButtonText: {
    fontWeight: "bold",
    color: "white",
    fontSize: 18,
  },
  inputBox: {
    borderWidth: 3,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 10,
    borderRadius: 10,
    fontSize: 18,
  },
  todo: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 5,
  },
  actions: {
    flexDirection: "row",
    gap: 10,
  },
});
