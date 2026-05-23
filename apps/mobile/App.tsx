import './src/global.css';

import 'react-native-gesture-handler';
import {
  Geist_400Regular,
  Geist_500Medium,
  Geist_600SemiBold,
  Geist_700Bold,
} from '@expo-google-fonts/geist';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { HeroUINativeProvider } from 'heroui-native';
import { cloneElement, useEffect } from 'react';
import { Text, type TextProps } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { TamaguiProvider } from 'tamagui';

import { HomeScreen } from '@/screens/HomeScreen';
import { tamaguiConfig } from './tamagui.config';

void SplashScreen.preventAutoHideAsync();

// RN Text doesn't inherit fontFamily from ancestor Views, and React 19 removed
// defaultProps for function components — so we wrap Text.render once at module
// load to apply Geist as the default for every <Text> in the tree.
type TextRender = (
  props: TextProps,
  ref: React.Ref<Text>,
) => React.ReactElement<{ style?: TextProps['style'] }>;
type TextWithRender = typeof Text & { render: TextRender };

const TextWithRender = Text as TextWithRender;
if (!('__geistPatched' in TextWithRender)) {
  const originalRender = TextWithRender.render;
  TextWithRender.render = function patchedRender(props, ref) {
    const element = originalRender.call(this, props, ref);
    return cloneElement(element, {
      style: [{ fontFamily: 'Geist_400Regular' }, element.props.style],
    });
  };
  Object.defineProperty(TextWithRender, '__geistPatched', { value: true });
}

export default function App(): React.JSX.Element | null {
  const [loaded, error] = useFonts({
    Geist_400Regular,
    Geist_500Medium,
    Geist_600SemiBold,
    Geist_700Bold,
  });

  useEffect(() => {
    if (loaded || error) {
      void SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }

  return (
    <GestureHandlerRootView className="flex-1">
      <SafeAreaProvider>
        <TamaguiProvider config={tamaguiConfig} defaultTheme="light">
          <HeroUINativeProvider>
            <HomeScreen />
            <StatusBar style="auto" />
          </HeroUINativeProvider>
        </TamaguiProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
