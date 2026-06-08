// frontend/utils/fonts.js
import * as Font from 'expo-font';
import { Poppins_400Regular, Poppins_600SemiBold, Poppins_700Bold } from '@expo-google-fonts/poppins';

export const loadFonts = async () => {
  await Font.loadAsync({
    'Poppins-Regular': Poppins_400Regular,
    'Poppins-SemiBold': Poppins_600SemiBold,
    'Poppins-Bold': Poppins_700Bold,
  });
};

export const fontStyles = {
  regular: { fontFamily: 'Poppins-Regular' },
  semiBold: { fontFamily: 'Poppins-SemiBold' },
  bold: { fontFamily: 'Poppins-Bold' },
};