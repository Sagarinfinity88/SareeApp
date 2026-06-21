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

import {Colors} from '../../common/theme/colors';
import {verticalScale} from '../../common/theme/responsive';
import {styles} from './styles';
import {supabase} from '../../config/supabase';
import {useBackHandler} from '../../common/hooks/useBackHandler';
import {fonts} from '../../common/theme/fonts';

const WorkListScreen = ({navigation}: any) => {
  const [workList, setWorkList] = useState([]);

  const [loading, setLoading] = useState(false);

  const [refreshing, setRefreshing] = useState(false);

  // 🔙 BACK HANDLER
  useBackHandler(() => {
    navigation.navigate('Dashboard');
    return true;
  });

  // 🔥 SCREEN FOCUS
  useFocusEffect(
    useCallback(() => {
      getAssignments();
    }, []),
  );

  // 📦 GET ASSIGNMENTS
  const getAssignments = async () => {
    try {
      setLoading(true);

      const {data, error} = await supabase
        .from('assignments')
        .select(
          `
          *,
          sarees(*),
          workers(*)
        `,
        )
        .order('created_at', {
          ascending: false,
        });

      if (error) {
        console.log(error);
        return;
      }

      if (data) {
        setWorkList(data);
      }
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
    getAssignments();
  }, []);

  // 📄 RENDER ITEM
  const renderItem = ({item}: any) => {
    return (
      <TouchableOpacity
        activeOpacity={0.8}
        style={styles.card}
        onPress={() =>
          navigation.navigate('WorkDetailsScreen', {
            item,
          })
        }>
        <Image
          source={{
            uri: item?.sarees?.image,
          }}
          style={styles.image}
        />

        <View style={{flex: 1}}>
          <Text style={styles.saree}>{item?.sarees?.name}</Text>

          <Text style={styles.text}>Worker : {item?.workers?.name}</Text>
        </View>

        <View
          style={[
            styles.statusContainer,
            {
              backgroundColor:
                item.status === 'Pending' ? '#E67E22' : '#27AE60',
            },
          ]}>
          <Text style={styles.statusText}>{item?.status}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={Colors.black[14]} barStyle="light-content" />

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Work List</Text>
      </View>

      {/* LOADER */}
      {loading ? (
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <ActivityIndicator size="large" color={Colors.yellow[10]} />
        </View>
      ) : (
        <FlatList
          data={workList}
          keyExtractor={(item: any) => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={{
            paddingBottom: verticalScale(30),
          }}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={Colors.yellow[10]}
            />
          }
          ListEmptyComponent={() => (
            <View
              style={{
                alignItems: 'center',
                marginTop: verticalScale(50),
              }}>
              <Text
                style={{
                  color: Colors.gray,
                  fontSize: 16,

                  fontFamily: fonts.regular,
                }}>
                No Work Found
              </Text>
            </View>
          )}
        />
      )}
    </View>
  );
};

export default WorkListScreen;
