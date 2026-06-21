import React, {useCallback, useState, useEffect} from 'react';

import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  StatusBar,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';

import {useFocusEffect} from '@react-navigation/native';

import {supabase} from '../../config/supabase';
import {Colors} from '../../common/theme/colors';
import {verticalScale} from '../../common/theme/responsive';
import {styles} from './styles';
import {useBackHandler} from '../../common/hooks/useBackHandler';
import {Images} from '../../common/theme/images';
import {fonts} from '../../common/theme/fonts';

const PendingWorkScreen = ({navigation}: any) => {
  const [pendingList, setPendingList]: any = useState([]);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useBackHandler(() => {
    navigation.navigate('WorkListScreen');
    return true;
  });

  useFocusEffect(
    useCallback(() => {
      getPendingWork();
    }, []),
  );

  useEffect(() => {
    getPendingWork();
  }, []);

  // 🔥 FETCH DATA
  const getPendingWork = async () => {
    try {
      const {data, error} = await supabase
        .from('assignments')
        .select(
          `
          *,
          sarees:saree_id(*),
          designs:design_id(*),
          workers:worker_id(*)
        `,
        )
        .eq('status', 'Pending')
        .order('created_at', {ascending: false});

      if (error) {
        console.log(error);
        return;
      }

      setPendingList(data || []);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // 🔄 PULL TO REFRESH
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    getPendingWork();
  }, []);

  const renderItem = ({item}: any) => {
    const imageUri =
      item?.designs?.image && item.designs.image.trim() !== ''
        ? item.designs.image
        : null;

    return (
      <TouchableOpacity
        activeOpacity={0.8}
        style={styles.card}
        onPress={() => navigation.navigate('WorkDetailsScreen', {item})}>
        <Image
          source={imageUri ? {uri: imageUri} : Images.saree}
          style={styles.image}
        />

        <View style={{flex: 1}}>
          <Text style={styles.saree}>{item?.sarees?.name}</Text>

          <Text style={styles.text}>Design : {item?.designs?.design_name}</Text>

          <Text style={styles.text}>Worker : {item?.workers?.name}</Text>

          <Text style={styles.text}>Total Buta : {item?.total_buta}</Text>
        </View>

        <View style={styles.statusContainer}>
          <Text style={styles.statusText}>Pending</Text>
        </View>
      </TouchableOpacity>
    );
  };

  // ⏳ LOADER UI
  if (loading) {
    return (
      <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
        <ActivityIndicator size="large" color={Colors.black[14]} />
        <Text style={{marginTop: 10, color: Colors.gray}}>
          Loading Pending Work...
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={Colors.black[14]} barStyle="light-content" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Pending Work</Text>
      </View>

      <FlatList
        data={pendingList}
        keyExtractor={item => item.id.toString()}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: verticalScale(30),
        }}
        // 🔄 PULL TO REFRESH
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        // 📭 EMPTY STATE
        ListEmptyComponent={() => {
          return (
            <View
              style={{
                alignItems: 'center',
                marginTop: verticalScale(100),
              }}>
              <Text
                style={{
                  fontSize: 16,
                  color: Colors.gray,
                  fontFamily: fonts.regular,
                }}>
                No Pending Work Found
              </Text>
            </View>
          );
        }}
      />
    </View>
  );
};

export default PendingWorkScreen;
