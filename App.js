import { StatusBar } from 'expo-status-bar';
import { StatusBar as ReactStatusBar, StyleSheet, Text, View, SectionList, TouchableOpacity } from 'react-native';

const datasource = [
    {
        data: [
            {key: 'a'},
            {key: 'e'},
            {key: 'i'},
            {key: 'o'},
        ],
        title: "Vowels"
    },
    {
        data: [
            {key: 'b'},
            {key: 'c'},
            {key: 'd'},
            {key: 'f'},
            {key: 'g'},
            {key: 'h'},
            {key: 'j'},
            {key: 'k'},
            {key: 'l'},
            {key: 'm'},
            {key: 'n'},
            {key: 'p'},
            {key: 'q'},
            {key: 'r'},
            {key: 's'},
        ],
        title: "Consonants"
    }
];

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
            <SectionList sections={datasource} renderItem={renderItem} renderSectionHeader={({section: {title} }) => (
                <Text style={[styles.headerText, title === "Vowels" ? styles.vowelText : styles.consonantText ]}>{title}</Text>
            )} />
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
        padding: 10,
    },
    vowelText: {
      backgroundColor: '#87ceeb',
    },
    consonantText: {
      backgroundColor: '#f0e68c',
    },

    headerText: {
        fontSize: 20,
        margin:10,
        textAlign: 'center',
        fontWeight: 'bold',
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
