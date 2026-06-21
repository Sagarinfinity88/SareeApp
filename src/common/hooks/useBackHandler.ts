import { Alert, BackHandler } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback } from 'react';

export const useBackHandler = (onBack, exitApp = false) => {
  useFocusEffect(
    useCallback(() => {
      const backAction = () => {
        if (exitApp) {
          Alert.alert('Hold on!', 'Are you sure you want to exit?', [
            { text: 'Cancel', style: 'cancel' },
            { text: 'YES', onPress: () => BackHandler.exitApp() },
          ]);
          return true;
        }

        if (onBack) {
          return onBack();
        }

        return false;
      };

      const subscription = BackHandler.addEventListener(
        'hardwareBackPress',
        backAction,
      );

      return () => subscription.remove();
    }, [onBack, exitApp]),
  );
};
