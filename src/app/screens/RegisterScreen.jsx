import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ButtonForm from "../components/ButtonForm";
import LabeledInput from "../components/LabeledInput";

export default function RegisterScreen() {
    return(
        <SafeAreaView style={styles.safeArea}>
                    <ScrollView>
                        <Text style={styles.title}>Insira alguns dados básicos</Text>
                        <View style={styles.form}>
                    <LabeledInput
                        label="Nome"  
                        placeholder="Digite seu nome completo"   
                    />
        
                    <LabeledInput
                        label="Email"
                        placeholder="Digite seu endereço email" 
                                 
                    />
                    <LabeledInput
                        label="Crie uma senha"
                        placeholder="Insira sua senha" 
                                
                    />
                    <LabeledInput
                        label="Repita a senha"
                        placeholder="Insira sua senha" 
                                 
                    />



                    <ButtonForm
                        textButtom="avançar" 
                                     
                    />           
                      </View>
                  </ScrollView> 
              </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    title: {
        fontSize: 20,
        fontWeight: "700",
        textAlign: "center",
        color: "#6B6371", 
        marginBottom: 26,

    },

    forgetText:{
        color: "#00213D",
        fontSize: 13,
        fontWeight: "600",
        textDecorationLine: "underline"
    },

    forget:{
        marginTop: 14,
        alignSelf: "center", // Centraliza o botãp dentro do container "View"
    },

    footer: {
        marginTop: 30,
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
    },
    form: {
        width: "100%",
        margimTop: 16,
        paddingHorizontal: 20,
    },

    footerText: {
        fontSize: 13,
        color: "#3A3A3A",
    },

    footerLink: {
        color: "#0E73E8",
        fontSize: 13,
        fontWeight: "700",
        
    },

})