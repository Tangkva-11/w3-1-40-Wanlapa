import { View, Text, Button, TextInput } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useState } from 'react'

export default function Cal() {
    const router = useRouter()
    const [ side , setSide ] = useState(0)
    const [ area , setArea ] = useState(0)

    function CalArea() {
        var result = side * side 
        setArea(result)
    }

  return (
    <SafeAreaView style={{backgroundColor : '#FFCCCC' ,flex:1,justifyContent:"center",
      width:"100%",height:"100%",gap:10,padding:10}}>

      <View style={{backgroundColor:'#FFFFFF',borderRadius:20,width:'100%',height:'35%',padding:20,display:'flex',justifyContent:'center'}}>

       <View style={{alignItems :"center",margin:5 }}>
          <Text style={{fontSize:20}}>คำนวณพื้นที่สี่เหลี่ยมจตุรัส</Text>
       </View>

       <View style={{alignItems :"center",margin:5 }}>
          <Text>ขนาดของด้าน : {side} , พื้นที่สี่เหลี่ยมจัตุรัส : {area}</Text>
       </View>

       <TextInput 
           style={{borderWidth : 1 ,borderRadius : 20,margin:5}} 
           placeholder='กรอกขนาดของด้าน'
           value={side.toString()}
           onChangeText={(e) => setSide(Number(e))}
       />

       <View style={{borderWidth : 1 ,borderRadius : 1 ,margin : 5}}>
          <Button color ='#F08080' title='คำนวณ' onPress={() => CalArea()} />
       </View>

       <View style={{borderWidth : 1 ,borderRadius : 1 ,margin : 5}}>
         <Button color ='#B22222' title='กลับหน้าหลัก' onPress={() => router.navigate("/")}/>
       </View>

       </View>

    </SafeAreaView>
  )
}