import { StyleSheet, View } from "react-native";
import { Header } from "../components/Header";
import { Todo } from "../components/Todo";
import { Button } from "../components/Button";


const HomeScreen = ({ navigation }: any) => {
    return (
        <View style={styles.container} >
            <Header title="Welcome to Todo Screen!" />
            
            <View style={styles.btnContainer}>
                <Button label="Go To QuotesScreen" onPress={() => navigation.navigate("QuotesScreen")} />
            </View>
            <View style={{ flex: 1 }}>
                <Todo />
            </View>
            
        </View>
    );
}

export default HomeScreen;
const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 10,
    },
    btnContainer: {
        marginVertical: 20,
        alignItems: 'flex-end',
    }
});