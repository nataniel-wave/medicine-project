import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Text, View } from "react-native";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { cores } from "./theme/theme";
import { profile } from "./modules/profile";
import { medicine } from "./modules/medicines";
import { historic } from "./modules/historic";
import { today } from "./modules/today";

export default function Router() {

  const Tab = createBottomTabNavigator();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: cores.white,
        tabBarInactiveTintColor: cores.gray,
        tabBarLabelStyle: { fontSize: 12, marginTop: 0 },
        tabBarStyle: { height: 70, backgroundColor: cores.menuBar },
        tabBarIcon: ({ color }) => {
          let iconName = "";
          let IconComponent: any = Ionicons;

          switch (route.name) {
            case "Medicine":
              IconComponent = MaterialIcons;
              iconName = 'medication';
              break;

            case "Historic":
              IconComponent = MaterialIcons;
              iconName = 'history';
              break;

            case "Today":
              IconComponent = Ionicons;
              iconName = 'today';
              break;

            case "Profile":
              IconComponent = Ionicons;
              iconName = 'person';
              break;
          }
          return (
            <IconComponent
              name={iconName}
              size={24}
              color={color}
              style={{marginBttom: 2}}
             />
          )
        },
      })}
    >
      <Tab.Screen name="Medicine" component={medicine} />
      <Tab.Screen name="Today" component={today} />
      <Tab.Screen name="Historic" component={historic} />
      <Tab.Screen name="Profile" component={profile} />
    </Tab.Navigator>
  );
}
