import { useRouter } from 'expo-router'
import React from 'react'
import { Button, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function App() {
    const router = useRouter()
  return (
    <SafeAreaView style={{backgroundColor : '#FFCCCC' ,flex:1,justifyContent:"center",
      width:"100%",height:"100%",gap:10,padding:10}}>
        
      <View style={{backgroundColor:'#FFFFFF',borderRadius:20,width:'100%',height:'25%',padding:20,display:'flex'}}>
        
       <View style={{alignItems :"center", margin:5 }}>
          <Text style={{fontSize:25}}>เริ่มคำนวณ</Text>
       </View>

       <View style={{borderWidth : 1 ,borderRadius : 1 ,margin : 5}}>
          <Button color = '#FA8072' title='หน้าคำนวณพื้นที่สี่เหลี่ยมจัตุรัส' onPress={() => router.navigate("/Cal")}/>
       </View>

       <View style={{borderWidth : 1 ,borderRadius : 1 ,margin : 5}}>
          <Button color = '#B22222' title='หน้าคำนวณเส้นรอบรูปสามเหลี่ยม' onPress={() => router.navigate("/triangle")}/>
       </View>

      </View>

    </SafeAreaView>
  )
}
//ข้อ 6