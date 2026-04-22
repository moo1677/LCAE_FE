import {
  Feather,
  Ionicons,
  MaterialCommunityIcons,
  SimpleLineIcons,
} from "@expo/vector-icons";
import { usePathname, useRouter } from "expo-router";
import type { ReactNode } from "react";
import { Pressable, Text, View } from "react-native";

type TabItem = {
  key: string;
  label: string;
  route: string;
  iconSize?: number;
  renderIcon: (color: string, size: number) => ReactNode;
};

const ACTIVE_COLOR = "#1a1f36";
const INACTIVE_COLOR = "#b7bac6";
const DEFAULT_TAB_ICON_SIZE = 22;

const tabs: TabItem[] = [
  {
    key: "home",
    label: "홈",
    route: "/",
    renderIcon: (color, size) => (
      <Feather name="home" size={size} color={color} />
    ),
  },
  {
    key: "map",
    label: "지도",
    route: "/map",
    renderIcon: (color, size) => (
      <SimpleLineIcons name="location-pin" size={size} color={color} />
    ),
  },
  {
    key: "live",
    label: "라이브",
    route: "/live",
    renderIcon: (color, size) => (
      <MaterialCommunityIcons name="headphones" size={size} color={color} />
    ),
  },
  {
    key: "message",
    label: "메시지",
    route: "/message",
    renderIcon: (color, size) => (
      <MaterialCommunityIcons
        name="message-processing-outline"
        size={size}
        color={color}
      />
    ),
  },
  {
    key: "reservation",
    label: "예약",
    route: "/reservation",
    renderIcon: (color, size) => (
      <Ionicons name="calendar-clear-outline" size={size} color={color} />
    ),
  },
  {
    key: "mypage",
    label: "마이",
    route: "/mypage",
    renderIcon: (color, size) => (
      <Feather name="user" size={size} color={color} />
    ),
  },
];

export function NavigationBar() {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <View className="border-t border-[#ececf3] bg-white px-2 pb-7 pt-4">
      <View className="flex-row items-start justify-between px-6">
        {tabs.map((tab) => {
          const isActive = pathname === tab.route;
          const color = isActive ? ACTIVE_COLOR : INACTIVE_COLOR;
          const iconSize = tab.iconSize ?? DEFAULT_TAB_ICON_SIZE;

          return (
            <Pressable
              key={tab.key}
              onPress={() => {
                if (isActive) {
                  return;
                }

                router.replace(tab.route as never);
              }}
              className="min-w-13 items-center mb-5"
              hitSlop={10}
            >
              <View className="h-8 items-center justify-center">
                {tab.renderIcon(color, iconSize)}
              </View>
              <Text className="mt-1 text-3 font-medium" style={{ color }}>
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

export default NavigationBar;
