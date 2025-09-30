import { signOut } from "firebase/auth";
import { auth } from "../../firebaseConfig";
import { useState } from "react";
import { Alert, Platform, Modal, View, Text, Pressable, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

// Web modal styled to match mobile app (your existing one)
const WebConfirmModal = ({ visible, onConfirm, onCancel }) => {
  if (!visible) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0,0,0,0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 9999,
      }}
    >
      <div
        style={{
          background: "#000",
          padding: 30,
          borderRadius: 8,
          textAlign: "center",
          maxWidth: "350px",
          width: "90%",
          boxShadow: "0 4px 20px rgba(0,0,0,0.6)",
        }}
      >
        <p
          style={{
            fontSize: 16,
            fontWeight: "600",
            color: "white",
            marginBottom: 20,
            lineHeight: "24px",
          }}
        >
          Are you sure you want to sign out?
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <button
            onClick={onCancel}
            style={{
              padding: "14px 20px",
              backgroundColor: "rgba(0,0,0,0.4)",
              color: "white",
              fontSize: 16,
              fontWeight: "600",
              borderRadius: 8,
              border: "none",
              cursor: "pointer",
            }}
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            style={{
              padding: "14px 20px",
              fontSize: 16,
              fontWeight: "600",
              color: "white",
              borderRadius: 8,
              border: "none",
              cursor: "pointer",
              background:
                "linear-gradient(180deg, #ba43df 0%, #ff6ec4 50%, #4facfe 100%)",
            }}
          >
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
};

// New Mobile confirmation modal component
const MobileConfirmModal = ({ visible, onConfirm, onCancel }) => {
  return (
    <Modal transparent visible={visible} animationType="fade" onRequestClose={onCancel}>
      <View style={mobileStyles.backdrop}>
        <View style={mobileStyles.modalContainer}>
          <Text style={mobileStyles.title}>Are you sure you want to sign out?</Text>

          <Pressable onPress={onCancel} style={[mobileStyles.button, mobileStyles.cancelButton]}>
            <Text style={mobileStyles.buttonText}>Cancel</Text>
          </Pressable>

          <Pressable onPress={onConfirm} style={[mobileStyles.button, mobileStyles.signOutButton]}>
            <Text style={[mobileStyles.buttonText, { fontWeight: "700" }]}>Sign Out</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
};

const mobileStyles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    backgroundColor: "#000",
    padding: 30,
    borderRadius: 8,
    width: "80%",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.6,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    color: "white",
    marginBottom: 20,
    lineHeight: 24,
    textAlign: "center",
  },
  button: {
    width: "100%",
    paddingVertical: 14,
    borderRadius: 8,
    marginTop: 12,
    alignItems: "center",
  },
  cancelButton: {
    backgroundColor: "rgba(255, 255, 255, 0.15)",
  },
  signOutButton: {
    backgroundColor: "#ba43df",
  },
  buttonText: {
    color: "white",
    fontSize: 16,
  },
});

export function useSignOut() {
  const router = useRouter();
  const [modalVisible, setModalVisible] = useState(false);

  const doSignOut = async () => {
    try {
      await signOut(auth);

      setModalVisible(false);

      if (Platform.OS !== "web") {
        Alert.alert("Signed Out", "You have been signed out successfully.");
      }

      router.push("/authentication/auth");
    } catch (error) {
      if (Platform.OS === "web") alert("Error signing out: " + error.message);
      else Alert.alert("Error", error.message);
    }
  };

  const handleSignOut = () => {
    setModalVisible(true);
  };

  // Render web modal on web, mobile modal on native mobile
  const WebModal = Platform.OS === "web" ? (
    <WebConfirmModal visible={modalVisible} onConfirm={doSignOut} onCancel={() => setModalVisible(false)} />
  ) : null;

  const MobileModal = Platform.OS !== "web" ? (
    <MobileConfirmModal visible={modalVisible} onConfirm={doSignOut} onCancel={() => setModalVisible(false)} />
  ) : null;

  return { handleSignOut, WebModal, MobileModal };
}
