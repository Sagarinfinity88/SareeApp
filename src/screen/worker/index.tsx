import React, {useEffect, useState, useCallback} from 'react';

import {
  View,
  Text,
  StatusBar,
  FlatList,
  TouchableOpacity,
  TextInput,
  Alert,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';

import Ionicons from 'react-native-vector-icons/Ionicons';

import {Colors} from '../../common/theme/colors';
import {verticalScale} from '../../common/theme/responsive';
import {styles} from './styles';
import {supabase} from '../../config/supabase';
import {useBackHandler} from '../../common/hooks/useBackHandler';

const WorkerMasterScreen = ({navigation}: any) => {
  const [workerName, setWorkerName] = useState('');
  const [phone, setPhone] = useState('');
  const [workerList, setWorkerList]: any = useState([]);

  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  useBackHandler(() => {
    navigation.navigate('Dashboard');
    return true;
  });

  useEffect(() => {
    getWorkers();
  }, []);

  // 🔥 GET WORKERS
  const getWorkers = async () => {
    try {
      setLoading(true);

      const {data, error} = await supabase
        .from('workers')
        .select('*')
        .order('created_at', {ascending: false});

      if (error) {
        console.log(error);
        return;
      }

      setWorkerList(data || []);
    } catch (err) {
      console.log('GET WORKER CATCH ERROR => ', err);
    } finally {
      setLoading(false);
    }
  };

  // 🔥 PULL TO REFRESH
  const onRefresh = useCallback(async () => {
    try {
      setRefreshing(true);
      await getWorkers();
    } finally {
      setRefreshing(false);
    }
  }, []);

  const addWorker = async () => {
    try {
      if (!workerName.trim()) {
        Alert.alert('Please enter worker name');
        return;
      }

      if (!phone.trim()) {
        Alert.alert('Please enter phone number');
        return;
      }

      if (phone.length !== 10) {
        Alert.alert('Phone number must be 10 digits');
        return;
      }

      setLoading(true);

      const {error} = await supabase.from('workers').insert([
        {
          name: workerName,
          phone: phone,
        },
      ]);

      if (error) {
        Alert.alert(error.message);
        return;
      }

      setWorkerName('');
      setPhone('');
      getWorkers();
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const deleteWorker = async (id: number) => {
    try {
      const {error} = await supabase.from('workers').delete().eq('id', id);

      if (!error) {
        getWorkers();
      }
    } catch (err) {
      console.log(err);
    }
  };

  const renderItem = ({item}: any) => {
    return (
      <View style={styles.workerCard}>
        <View style={{flex: 1}}>
          <Text style={styles.workerName}>{item.name}</Text>
          <Text style={styles.phone}>{item.phone}</Text>
        </View>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => deleteWorker(item.id)}
          style={styles.deleteBtn}>
          <Ionicons name="trash" size={20} color={Colors.white} />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={Colors.black[14]} barStyle="light-content" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Worker Master</Text>
        <Text style={styles.subTitle}>Manage Workers</Text>
      </View>

      <View style={styles.formContainer}>
        <Text style={styles.label}>Worker Name</Text>

        <TextInput
          placeholder="Enter Worker Name"
          placeholderTextColor={Colors.placeholder}
          style={styles.input}
          value={workerName}
          onChangeText={setWorkerName}
        />

        <Text style={styles.label}>Phone Number</Text>

        <TextInput
          placeholder="Enter Phone Number"
          placeholderTextColor={Colors.placeholder}
          style={styles.input}
          keyboardType="number-pad"
          maxLength={10}
          value={phone}
          onChangeText={setPhone}
        />

        <TouchableOpacity
          activeOpacity={0.8}
          style={styles.addBtn}
          onPress={addWorker}
          disabled={loading}>
          <Text style={styles.addText}>
            {loading ? 'Loading...' : 'Add Worker'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* 🔥 LOADER */}
      {loading && (
        <ActivityIndicator
          size="large"
          color={Colors.black[14]}
          style={{marginTop: 10}}
        />
      )}

      <FlatList
        data={workerList}
        keyExtractor={item => item.id.toString()}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: verticalScale(30),
          paddingTop: verticalScale(10),
        }}
        // 🔥 PULL TO REFRESH
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={() => {
          return (
            <View
              style={{
                alignItems: 'center',
                marginTop: verticalScale(80),
              }}>
              <Text style={{color: Colors.gray, fontSize: 16}}>
                No Workers Found
              </Text>
            </View>
          );
        }}
      />
    </View>
  );
};

export default WorkerMasterScreen;
