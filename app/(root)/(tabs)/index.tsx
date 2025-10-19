import {Text, View} from "react-native";
import {Link} from "expo-router";

export default function Index() {
    return (
        <View className="flex-1 justify-center items-center"
        >
            <Text className="font-bold text-lg ">Welcome to new App</Text>
            <Link href={"/sign-in"}>Sign In</Link>
            <Link href={"/explore"}>Explore</Link>
            <Link href={"/profile"}>Profile</Link>
            <Link href={"/properties/1"}>Properties</Link>
        </View>
    );
}
