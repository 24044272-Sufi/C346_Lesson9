import { StatusBar } from 'expo-status-bar';
import { StatusBar as ReactStatusBar, StyleSheet, Text, View, FlatList, TouchableOpacity } from 'react-native';

const datasource = [
    {key: 'a'},
    {key: 'b'},
    {key: 'c'},
]

const renderItem = ({item}) => {
    return (
        <TouchableOpacity style={styles.opacityStyle} >
            <Text style={styles.textStyle}>{item.key}</Text>
        </TouchableOpacity>
    )
}

export default function App() {
    return (
        <View style={styles.container}>
            <StatusBar style="auto" />
            <FlatList data={datasource} renderItem={renderItem}/>
        </View>
    );
}


const statusBarHeight = () => {
    return ReactStatusBar.currentHeight;
}

const styles = StyleSheet.create({
    container : {
        flex: 1,
        marginTop: statusBarHeight(),

    },
    opacityStyle: {
        borderWidth: 1,
        flex: 1,

    },
    textStyle: {
        fontSize: 15,
        margin: 10,
        textAlign: 'left',
    }
});
