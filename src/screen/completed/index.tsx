import React, {useCallback, useState} from 'react';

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
import {fonts} from '../../common/theme/fonts';

const CompletedWorkScreen = ({navigation}: any) => {
  const [completedList, setCompletedList] = useState<any[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(false);

  useBackHandler(() => {
    navigation.navigate('WorkListScreen');
    return true;
  });

  const getCompletedWork = async () => {
    try {
      setLoading(true);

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
        .eq('status', 'Completed')
        .order('created_at', {ascending: false});

      if (error) {
        console.log('COMPLETED ERROR => ', error);
        return;
      }

      setCompletedList(data || []);
    } catch (err) {
      console.log('COMPLETED CATCH ERROR => ', err);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      getCompletedWork();
    }, []),
  );

  // 🔥 Pull to refresh
  const onRefresh = useCallback(async () => {
    try {
      setRefreshing(true);
      await getCompletedWork();
    } finally {
      setRefreshing(false);
    }
  }, []);

  const renderItem = ({item}: any) => {
    return (
      <TouchableOpacity
        activeOpacity={0.8}
        style={styles.card}
        onPress={() => navigation.navigate('WorkDetailsScreen', {item})}>
        <Image source={{uri: item?.designs?.image}} style={styles.image} />

        <View style={styles.contentContainer}>
          <Text style={styles.sareeName}>{item?.sarees?.name}</Text>

          <Text style={styles.detailText}>
            Design : {item?.designs?.design_name}
          </Text>

          <Text style={styles.detailText}>Worker : {item?.workers?.name}</Text>

          <Text style={styles.detailText}>Qty : {item?.saree_qty}</Text>

          <Text style={styles.detailText}>Total Buta : {item?.total_buta}</Text>
        </View>

        <View style={styles.statusContainer}>
          <Text style={styles.statusText}>Completed</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={Colors.black[14]} barStyle="light-content" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Completed Work</Text>
        <Text style={styles.subTitle}>
          Total Completed : {completedList.length}
        </Text>
      </View>

      {/* 🔥 Loader */}
      {loading && (
        <ActivityIndicator
          size="large"
          color={Colors.black[14]}
          style={{marginTop: 20}}
        />
      )}

      <FlatList
        data={completedList}
        keyExtractor={item => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={{
          paddingBottom: verticalScale(30),
        }}
        showsVerticalScrollIndicator={false}
        // 🔥 Pull to refresh
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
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
                No Completed Work Found
              </Text>
            </View>
          );
        }}
      />
    </View>
  );
};

export default CompletedWorkScreen;
