import { useRouter } from 'expo-router'
import React, { useState } from 'react'
import { Button, Text, TextInput, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function Cal() {
    const router = useRouter()
    const [ A , setA ] = useState(0)
    const [ B , setB ] = useState(0)
    const [ C , setC ] = useState(0)
    const [ area , setArea ] = useState(0)

    function CalArea() {
        var result = A + B + C
        setArea(result)
    }

  return (
    <SafeAreaView style={{backgroundColor : '#FFCCCC',flex:1,justifyContent:'center',width:"100%",height:"100%",gap:10,padding:10}}>

      <View style={{backgroundColor:'#FFFFFF',borderRadius:20,width:'100%',height:'45%',padding:20,display:'flex'}}>

       <View style={{alignItems :"center",margin:5 }}>
          <Text style={{fontSize:20}}>คำนวณเส้นรอบรูปสามเหลี่ยม</Text>
       </View>

       <View style={{alignItems :"center",margin:5 }}>
          <Text>ด้าน1 : {A} , ด้าน2 : {B} , ด้าน3 : {C} เส้นรอบรูปสามเหลี่ยม : {area}</Text>
       </View>

       <TextInput 
           style={{borderWidth : 1 ,borderRadius : 20 ,margin : 5,backgroundColor : '#FFC0CB'}} 
           placeholder='กรอกขนาดของด้าน1'
           value={A.toString()}
           onChangeText={(e) => setA(Number(e))}
       />

       <TextInput 
           style={{borderWidth : 1 ,borderRadius : 20 ,margin : 5,backgroundColor : '#87CEFA'}} 
           placeholder='กรอกขนาดของด้าน2'
           value={B.toString()}
           onChangeText={(e) => setB(Number(e))}
       />

       <TextInput 
           style={{borderWidth : 1 ,borderRadius : 20 ,margin : 5,backgroundColor : '#98FB98'}} 
           placeholder='กรอกขนาดของด้าน3'
           value={C.toString()}
           onChangeText={(e) => setC(Number(e))}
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