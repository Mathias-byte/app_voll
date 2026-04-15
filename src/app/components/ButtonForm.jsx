import { Pressable, StyleSheet, Text } from "react-native";

const BG_BUTTON = "#00213D";
const TEXT_PRIMARY = "#FFFFFF"

// Exportação de componentes de recuo
export default function ButtonForm({ textButtom }) {
    return (
        <Pressable style={styles.button}>
            <Text style={styles.title}>
                {textButtom ? textButtom : "Não informado"}
            </Text>
        </Pressable>
    )
}

const styles = StyleSheet.create({
    button: {
        backgroundColor: BG_BUTTON,
        borderRadius: 8,
        marginHorizontal: 20,
        marginVertical: 10,
    },
    title: {
        color: TEXT_PRIMARY,
        marginTop: 2,
        textAlign: "center",
        paddingVertical: 7,
    }
})

