import React, { useEffect } from 'react'
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native'

const SplashScreen = ({navigation}) => {

    useEffect(()=>{
         const timer = setTimeout(()=>{
            navigation.replace('OnboardingScreen')
         },3000);

         return ()=>{clearTimeout(timer)}
    },[])

    
  return (
    <View style={styles.container}>
        <Text style={styles.logo}>📚</Text>

        <Text style={styles.title}> PrepWise AI </Text>
        <Text style={styles.subtitle}> Study Smarter. Prepare Better. Get Hired. </Text>

        <ActivityIndicator size='large' color='#4F46E5' style={{marginTop:50}}/>
    </View>
  )
}

export default SplashScreen


const styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:'#FFFFFF',
        justifyContent:'center',
        alignItems:'center',
        paddingHorizontal:20
    },

    logo:{
        fontSize:90,
        marginBottom:40
    },

    title:{
        fontSize:32,
        fontWeight:'bold',
        color:'#4F46E5'
    },

    subtitle:{
        fontSize:16,
        color:'#6B7280',
        textAlign:'center',
        marginTop:16,
        paddingHorizontal:20
    }
})