import React from 'react';
import { TouchableOpacity, Text, StyleSheet, } from 'react-native';
import { CustomButtonProps } from './Button.interface';


export const Button: React.FC<CustomButtonProps> = ({
  label,
  color = '#4CAF50',
  textColor = '#fff',
  onPress,
}) => {
  return (
    <TouchableOpacity
      style={[styles.button, { backgroundColor: color }]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={[styles.buttonText, { color: textColor }]}>{label}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    width:250,
    height:50,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});


