import React, {useCallback, useEffect, useState} from 'react';
import {
  View,
  Text,
  StatusBar,
  TouchableOpacity,
  ScrollView,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';

import {Colors} from '../../common/theme/colors';
import {styles} from './styles';
import {Images} from '../../common/theme/images';
import {supabase} from '../../config/supabase';
import {useBackHandler} from '../../common/hooks/useBackHandler';
import {useFocusEffect} from '@react-navigation/native';

const DashboardScreen = ({navigation}: any) => {
  const [pendingCount, setPendingCount] = useState(0);
  const [completedCount, setCompletedCount] = useState(0);
  const [workerCount, setWorkerCount] = useState(0);
  const [sareeCount, setSareeCount] = useState(0);

  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);

  useBackHandler(null, true);

  useFocusEffect(
    useCallback(() => {
      getDashboardData();
    }, []),
  );

  useEffect(() => {
    getDashboardData();
  }, []);

  // 🔥 FETCH DATA
  const getDashboardData = async () => {
    try {
      const [pendingRes, completedRes, workerRes, sareeRes] = await Promise.all(
        [
          supabase
            .from('assignments')
            .select('*', {count: 'exact'})
            .eq('status', 'Pending'),

          supabase
            .from('assignments')
            .select('*', {count: 'exact'})
            .eq('status', 'Completed'),

          supabase.from('workers').select('*', {count: 'exact'}),

          supabase.from('sarees').select('*', {count: 'exact'}),
        ],
      );

      setPendingCount(pendingRes.count || 0);
      setCompletedCount(completedRes.count || 0);
      setWorkerCount(workerRes.count || 0);
      setSareeCount(sareeRes.count || 0);
    } catch (err) {
      console.log('DASHBOARD ERROR =>', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // 🔄 PULL TO REFRESH
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    getDashboardData();
  }, []);

  const dashboardData = [
    {
      id: 1,
      title: 'Sarees',
      image: Images.saree,
      screen: 'SareeMasterScreen',
      color: '#8E44AD',
    },
    // {
    //   id: 3,
    //   title: 'Workers',
    //   image: Images.saree,
    //   screen: 'WorkerMasterScreen',
    //   color: '#16A085',
    // },
    // {
    //   id: 4,
    //   title: 'Assign Work',
    //   image: Images.saree,
    //   screen: 'AssignWorkScreen',
    //   color: '#2980B9',
    // },
    // {
    //   id: 5,
    //   title: 'Pending',
    //   image: Images.saree,
    //   screen: 'PendingWorkScreen',
    //   color: '#C0392B',
    // },
    // {
    //   id: 6,
    //   title: 'Completed',
    //   image: Images.saree,
    //   screen: 'CompletedWorkScreen',
    //   color: '#27AE60',
    // },
    // {
    //   id: 7,
    //   title: 'Reports',
    //   image: Images.saree,
    //   screen: 'ReportsScreen',
    //   color: '#F39C12',
    // },
  ];

  const navigateScreen = screen => {
    switch (screen) {
      case 'SareeMasterScreen':
        navigation.navigate('Sarees', {screen});
        break;

      // case 'AssignWorkScreen':
      //   navigation.navigate('Assign', {screen});
      //   break;

      // case 'PendingWorkScreen':
      // case 'CompletedWorkScreen':
      //   navigation.navigate('Work', {screen});
      //   break;

      // case 'WorkerMasterScreen':
      //   navigation.navigate('More', {screen});
      //   break;
      // case 'ReportsScreen':
      //   navigation.navigate('More', {screen});
      //   break;
      default:
        navigation.navigate('Dashboard');
    }
  };

  // ⏳ LOADING UI
  if (loading) {
    return (
      <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
        <ActivityIndicator size="large" color={Colors.black[14]} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={Colors.black[14]} barStyle="light-content" />

      <View style={styles.headerContainer}>
        <Text style={styles.title}>Saree Work</Text>
        <Text style={styles.subTitle}>Management Dashboard</Text>
      </View>

      <View style={styles.summaryMainContainer}>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryCount}>{pendingCount}</Text>
          <Text style={styles.summaryLabel}>Pending Work</Text>
        </View>

        <View style={styles.summaryCard}>
          <Text style={styles.summaryCount}>{completedCount}</Text>
          <Text style={styles.summaryLabel}>Completed</Text>
        </View>
      </View>

      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}>
        <View style={styles.gridContainer}>
          {dashboardData.map(item => (
            <TouchableOpacity
              key={item.id}
              activeOpacity={0.8}
              style={[styles.cardContainer, {backgroundColor: item.color}]}
              onPress={() => navigateScreen(item.screen)}>
              <Text style={styles.cardTitle}>{item.title}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

export default DashboardScreen;
