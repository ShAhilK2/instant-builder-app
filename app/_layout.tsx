import { Colors } from "@/constants/Color";
import { db } from "@/lib/db";
import { Ionicons } from "@expo/vector-icons";
import { SplashScreen, Stack } from "expo-router";
import { useEffect } from "react";
import { Text, TouchableOpacity, View } from "react-native";

// Prevent the splash screen from auto-hiding
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const { isLoading, user, error } = db.useAuth();

  console.log(`🚀Root Layout : ${JSON.stringify(user)}`);
  useEffect(() => {
    if (!isLoading) {
      SplashScreen.hideAsync();
    }
  }, [isLoading]);

  if (error)
    return (
      <View>
        <Text>{error.message} </Text>
      </View>
    );
  return (
    <Stack>
      <Stack.Protected guard={!!user}>
        <Stack.Screen
          name="index"
          options={{
            title: "App Builder",
            headerRight: () => {
              return (
                <TouchableOpacity onPress={() => db.auth.signOut()}>
                  <Ionicons
                    name="log-out-outline"
                    size={24}
                    color={Colors.primary}
                  />
                </TouchableOpacity>
              );
            },
          }}
        />
      </Stack.Protected>

      <Stack.Protected guard={!user}>
        <Stack.Screen name="login" options={{ headerShown: false }} />
      </Stack.Protected>
    </Stack>
  );
}
