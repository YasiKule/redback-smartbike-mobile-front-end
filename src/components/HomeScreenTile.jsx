import { View, Text, TouchableOpacity } from "react-native";
import React from "react";
import { LinearGradient } from "expo-linear-gradient";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { router } from "expo-router";

// bright gradients similar to your other screens
const gradients = [
  ["#FF6A5A", "#FF8778"], // red/orange
  ["#A78BFA", "#7C3AED"], // purple
  ["#FDBA74", "#F59E0B"], // orange
  ["#34D399", "#10B981"], // green
  ["#60A5FA", "#3B82F6"], // blue
  ["#C084FC", "#7C3AED"], // violet
];

const HomeScreenTile = ({ item, index = 0 }) => {
  return (
    <TouchableOpacity
      onPress={() => {
        item.link && router.push(`${item.link}`);
      }}
      // ⬇️ SAME DIMENSIONS & LAYOUT as your original
      className="flex-1 aspect-square rounded-xl overflow-hidden"
      activeOpacity={0.85}
    >
      <LinearGradient
        // only the colors changed (from dark to bright)
        colors={gradients[index % gradients.length]}
        start={[0, 0]}
        end={[1, 1]}
        style={{ flex: 1 }}
      >
        <View className="flex-1 p-4">
          <View className="flex-row items-center justify-between">
            {/* slightly bolder/whiter text like other pages */}
            <Text className="text-white font-bold">{item.title}</Text>
            <MaterialIcons name="chevron-right" size={24} color="#FFFFFF" />
          </View>

          {/* icon block unchanged in layout, just sits nicer on bright bg */}
          <View className="flex-1 items-center justify-center">
            {item.icon}
          </View>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
};

export default HomeScreenTile;
