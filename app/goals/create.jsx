import { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  Pressable,
  Keyboard,
  Alert,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useGoals } from "../../hooks/useGoals";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";

const Create = () => {
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const { createGoal, fetchGoals } = useGoals();
  const router = useRouter();

  // ✅ URL validation function
  const isValidUrl = (value) => {
    const pattern = /^(https?:\/\/)[\w.-]+\.[a-z]{2,}(\/.*)?$/i;
    return pattern.test(value);
  };

  // ✅ Blocked keywords (basic porn filter)
  const blockedWords = ["porn", "xxx", "redtube", "xvideos", "onlyfans", "xnxx", "spankbang", "brazzers", "beeg", "youporn", "tnaflix", "tube8", "hclips", "porntube", "xhamster", "motherless",
    "hentaihaven", "rule34", "fap", "xvideos"];

  const containsBlockedWord = (value) =>
    blockedWords.some((word) => value.toLowerCase().includes(word));

  const showAlert = (message) => {
    if (Platform.OS === "web") {
      window.alert(message); // ✅ works in web
    } else {
      Alert.alert("Invalid URL", message); // ✅ works in Android/iOS
    }
  };

  const handleSubmit = async () => {
    if (!title.trim() || !url.trim()) return;

    if (!isValidUrl(url.trim())) {
      showAlert("Please use a valid link (e.g. https://example.com)");
      return;
    }

    if (containsBlockedWord(url.trim())) {
      showAlert("This website is not allowed.");
      return;
    }

    await createGoal({
      name: title,
      url: url,
    });

    setTitle("");
    setUrl("");
    Keyboard.dismiss();
    await fetchGoals();
    router.push("/goals");
  };

  return (
    <LinearGradient
      colors={["#ba43df", "#ff6ec4", "#4facfe"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={styles.container}
    >
      <SafeAreaView style={styles.safe}>
        <Text style={styles.title}>Add a New Link</Text>

        <TextInput
          style={styles.input}
          placeholder="Title (e.g. Instagram)"
          placeholderTextColor="#aaa"
          value={title}
          onChangeText={setTitle}
        />

        <TextInput
          style={styles.input}
          placeholder="URL (https://...)"
          placeholderTextColor="#aaa"
          value={url}
          onChangeText={setUrl}
          autoCapitalize="none"
        />

        <Pressable onPress={handleSubmit} style={styles.button}>
          <Text style={styles.buttonText}>Save Link</Text>
        </Pressable>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default Create;

const styles = StyleSheet.create({
  container: { flex: 1 },
  safe: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "white",
    marginBottom: 40,
    textAlign: "center",
  },
  input: {
    width: "95%",
    maxWidth: 400,
    backgroundColor: "rgba(255,255,255,0.9)",
    padding: 16,
    borderRadius: 10,
    marginBottom: 20,
    fontSize: 16,
  },
  button: {
    paddingVertical: 14,
    paddingHorizontal: 24,
    backgroundColor: "rgba(0,0,0,0.5)",
    borderRadius: 10,
    width: "95%",
    maxWidth: 400,
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontWeight: "600",
    fontSize: 16,
  },
});
