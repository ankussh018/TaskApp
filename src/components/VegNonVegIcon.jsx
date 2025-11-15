import React from 'react';
import { View, StyleSheet } from 'react-native';

const VegNonVegIcon = ({ type, size = 12 }) => {
  return (
    <View
      style={[
        styles.container,
        { borderColor: type === 'veg' ? 'green' : 'red' },
      ]}
    >
      <View
        style={[
          styles.innerCircle,
          {
            backgroundColor: type === 'veg' ? 'green' : 'red',
            width: size - 4,
            height: size - 4,
          },
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderRadius: 4,
    padding: 2,
    marginRight: 8,
  },
  innerCircle: {
    borderRadius: 2,
  },
});

export default VegNonVegIcon;
