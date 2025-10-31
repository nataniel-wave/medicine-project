import { SafeAreaView, Text, TouchableOpacity, View } from "react-native";
import { styles } from "./style";

interface HeaderProps {
  title: string;
  leftIcon?: React.ReactNode;
  rigthIcon?: React.ReactNode;
  onLeftPress?: () => void;
  onRigthPress?: () => void;
  containerStyle?: any;
}

export function Header({
  title,
  leftIcon,
  rigthIcon,
  onLeftPress,
  onRigthPress,
  containerStyle,
}: HeaderProps) {
  return (
    <SafeAreaView style={containerStyle}>
      <View style={styles.headerContainer}>
        <TouchableOpacity onPress={onLeftPress} style={styles.iconContainer}>
          {leftIcon}
        </TouchableOpacity>
        <Text style={styles.title}>{title}</Text>
        <TouchableOpacity onPress={onRigthPress} style={styles.iconContainer}>
          {rigthIcon}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
