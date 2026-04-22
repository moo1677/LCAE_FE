import { useQuery } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import { ActivityIndicator, Pressable, Text, View } from "react-native";
import { fetchSampleTodo } from "../api/fetchSampleTodo";
import { useCounterStore } from "../store/useCounterStore";

export function HomeScreen() {
  const router = useRouter();
  const count = useCounterStore((state) => state.count);
  const increment = useCounterStore((state) => state.increment);

  const { data, isLoading, isError, error, refetch, isFetching } = useQuery({
    queryKey: ["sample-todo"],
    queryFn: fetchSampleTodo,
    staleTime: 1000 * 60,
    retry: 1,
  });

  return (
    <View className="flex-1 items-center justify-center bg-slate-100 p-5">
      <Text className="mb-4 text-2xl font-bold">Expo Router + TypeScript 샘플</Text>

      <Text className="mb-2 text-lg">Zustand count: {count}</Text>
      <Pressable onPress={increment} className="mb-4 rounded bg-blue-600 p-3">
        <Text className="text-white">증가</Text>
      </Pressable>

      {isLoading ? (
        <ActivityIndicator />
      ) : isError ? (
        <View className="mb-4 items-center">
          <Text className="mb-2 text-red-500">
            API 호출 실패: {error instanceof Error ? error.message : "unknown"}
          </Text>
          <Pressable onPress={() => refetch()} className="rounded bg-red-500 p-3">
            <Text className="text-white">다시 시도</Text>
          </Pressable>
        </View>
      ) : (
        <View className="mb-4 items-center">
          <Text>TODO: {data?.title}</Text>
          {isFetching ? <Text className="mt-2 text-xs text-slate-500">새로고침 중...</Text> : null}
        </View>
      )}

      <Pressable onPress={() => router.push("/socket")} className="rounded bg-green-600 p-3">
        <Text className="text-white">Socket.IO / WebSocket 테스트 페이지로 이동</Text>
      </Pressable>
    </View>
  );
}
