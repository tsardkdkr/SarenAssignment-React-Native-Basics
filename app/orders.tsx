import React from 'react';
import { View, Text, FlatList, TextInput, KeyboardAvoidingView, Platform, StyleSheet 
} from 'react-native';
const inventory = [
  {id: 'a', val: 'Durian PHP 100'},
  {id: 'b', val: 'Mango Shake PHP 25'},
  {id: 'c', val: 'Mineral Tubig PHP 10'},
  {id: 'e', val: 'Durian Shake PHP 30'},
];
export default function OrdersScreen() {
  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
      style={v.page}
    >
      <FlatList
        data={inventory}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={v.row}>
          <Text>{item.val}</Text>
          </View>
        )}
      />
      <View style={v.foot}>
      <TextInput placeholder="Input text" style={v.field} />
      </View> </KeyboardAvoidingView>
  );
}

const v = StyleSheet.create({
  page: { flex: 1 },
  row: { padding: 15, borderBottomWidth: 1 },
  foot: { padding: 20 },
  field: { borderWidth: 1, padding: 8 }
});