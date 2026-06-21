import React, { useEffect } from 'react';
import { View, Text, Image, StatusBar } from 'react-native';
import { CommonActions } from '@react-navigation/native';
import { styles } from './styles';
import { Images } from '../../common/theme/images';

const SplashScreen = ({ navigation }: any) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [{ name: 'Main' }],
        }),
      );
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="light-content"
      />
      <Image
        source={Images.saree}
        style={styles.sareeImage}
        resizeMode="cover"
      />
      <View style={styles.overlay} />
      <View style={styles.contentContainer}>
        <View style={styles.logoContainer}>
          <Image
            source={Images.logo}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>
        <Text style={styles.title}>Saree Work</Text>
        <Text style={styles.subTitle}>Management</Text>
      </View>
    </View>
  );
};

export default SplashScreen;
