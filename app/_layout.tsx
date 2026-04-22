import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useMemo } from "react";
import { View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import NavigationBar from "../src/features/shared/NavigationBar";
import "../global.css";

export default function RootLayout() {
  const queryClient = useMemo(() => new QueryClient(), []);

  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <View className="flex-1 bg-white">
          <View className="flex-1">
            <Stack
              screenOptions={{
                headerBackButtonDisplayMode: "minimal",
                animation: "none",
              }}
            >
              <Stack.Screen name="index" options={{ headerShown: false }} />
              <Stack.Screen
                name="map"
                options={{ title: "지도", headerShown: false }}
              />
              <Stack.Screen
                name="live"
                options={{ title: "라이브", headerShown: false }}
              />
              <Stack.Screen
                name="message"
                options={{ title: "메시지", headerShown: false }}
              />
              <Stack.Screen
                name="reservation"
                options={{ title: "예약", headerShown: false }}
              />
              <Stack.Screen
                name="mypage"
                options={{ title: "마이페이지", headerShown: false }}
              />
              <Stack.Screen
                name="form"
                options={{ title: "폼/검증", headerShown: false }}
              />
              <Stack.Screen
                name="socket"
                options={{ title: "소켓 테스트", headerShown: true }}
              />
            </Stack>
          </View>
          <NavigationBar />
        </View>
        <StatusBar style="auto" />
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}
