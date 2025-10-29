import { GestureResponderEvent } from "@amazon-devices/react-native-kepler";

export  interface CustomButtonProps {
  label: string;            
  color?: string;           
  textColor?: string;       
  onPress?: (event: GestureResponderEvent) => void; 
}
