import React, { useState } from 'react';
import {
  View, Text, Image, ScrollView, Button, Modal, Alert, StyleSheet, TouchableOpacity 
} from 'react-native';
import { useRouter } from 'expo-router';
import SearchBar from '../components/SearchBar';

export default function HomeScreen() {
  const nav = useRouter();
  const [visible, setVisible] = useState(false);

  const closeAndAlert = () => {
    setVisible(false);
    Alert.alert("Notice", "Modal has been closed!");
  };

  return (
    <ScrollView style={v.base}>
      <Text style={v.txt}>Magsa Food Trip</Text>
      
      <Image 
        source={{ uri: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/13/39/71/e2/20180609-141242-mh152852921916.jpg?w=900&h=500&s=1'}} 
        style={v.pic} 
      />

      <SearchBar />

      <TouchableOpacity style={v.btn} onPress={() => nav.push('/orders')}>
        <Text style={{color: 'red', fontWeight: 'bold', textAlign: 'center'}}>VIEW ORDERS</Text>
      </TouchableOpacity>

      <Button title="OPEN MODAL" color="black" onPress={() => setVisible(true)} />

      <Modal visible={visible} animationType="slide">
        <View style={v.mid}>
          <Text style={{color: 'white', fontSize: 20, marginBottom: 20}}>This is a modal</Text>
          <Button title="Back to Home" color="black" onPress={closeAndAlert} />
        </View>
      </Modal>
    </ScrollView>
  );
}

const v = StyleSheet.create({
  base: { flex: 1, padding: 20, backgroundColor: 'red' }, 
  txt: { fontSize: 28, fontWeight: 'bold', color: 'white', textAlign: 'center' },
  pic: { width: '100%', height: 200, borderRadius: 10, marginVertical: 15 },
  btn: { backgroundColor: 'white', padding: 15, marginVertical: 10, borderRadius: 10 },
  mid: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'red' }
});