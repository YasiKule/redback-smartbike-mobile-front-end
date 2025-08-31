import { View, FlatList, Text } from "react-native";
import React, { useContext } from "react";
import Avatar from "@/components/Avatar";
import LastWeekActivity from "@/components/LastWeekActivity";
import HomeScreenTile from "@/components/HomeScreenTile";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { AuthContext } from "@/context/authContext";
import AntDesign from "@expo/vector-icons/AntDesign";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import CustomSafeArea from "@/components/CustomSafeArea";

const homeTiles = [
  {
    title: "Connect",
    link: "/connect",
    icon: <MaterialIcons name="link" size={42} color="#fff" />,
  },
  {
    title: "Start workout",
    link: "/workout/start",
    icon: <MaterialCommunityIcons name="bike" size={42} color="#fff" />,
  },
  {
    title: "Groups",
    link: "/groups",
    icon: <MaterialIcons name="groups" size={42} color="#fff" />,
  },
  {
    title: "Schedule",
    link: "/workoutSchedule",
    icon: <AntDesign name="calendar" size={42} color="#fff" />,
  },
  {
    title: "Friends",
    link: "/friendslist",
    icon: <MaterialIcons name="group" size={42} color="#fff" />,
  },
  {
    title: "Current Workout",
    link: "/currentWorkout",
    icon: <FontAwesome5 name="running" size={42} color="#fff" />,
  },
];

const Home = () => {
  const { user } = useContext(AuthContext);

  return (
    <CustomSafeArea applyTopInset={false} bgColour="white">
      <View className="flex-1 bg-white px-4 pb-4">
        
        {/* slim header */}
        <View className="flex-row items-center justify-between mt-4 mb-6">
          <View>
            <Text className="text-gray-600 text-base">Good Morning,</Text>
            <Text className="text-black font-extrabold text-2xl">
              {user?.username || "Username"}
            </Text>
          </View>
          <Avatar size={56} />
        </View>

        {/* chart card */}
        <View className="bg-white rounded-2xl p-4 shadow-sm mb-6">
          <LastWeekActivity />
        </View>

        {/* grid of tiles */}
        <FlatList
          data={homeTiles}
          keyExtractor={(item) => item.title}
          renderItem={({ item, index }) => (
            <HomeScreenTile item={item} index={index} />
          )}
          numColumns={2}
          columnWrapperClassName="gap-4"
          contentContainerClassName="gap-4"
          contentContainerStyle={{ paddingBottom: 24 }}
          nestedScrollEnabled
        />
      </View>
    </CustomSafeArea>
  );
};

export default Home;
