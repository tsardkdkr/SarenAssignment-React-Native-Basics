import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';

const SearchBar = () => {
  return (
    <View style={styles.wrapper}>
      <TextInput placeholder="Search products..." style={styles.box} />
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: { padding: 10, backgroundColor: '#f1f1f1', borderRadius: 5 },
  box: { height: 30 }
});

export default SearchBar;