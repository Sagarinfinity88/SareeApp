// import React, {useEffect, useState, useCallback} from 'react';

// import {
//   View,
//   Text,
//   StatusBar,
//   TouchableOpacity,
//   TextInput,
//   Image,
//   ScrollView,
//   Alert,
//   RefreshControl,
//   ActivityIndicator,
// } from 'react-native';

// import {Dropdown} from 'react-native-element-dropdown';
// import Share from 'react-native-share';
// import {useFocusEffect} from '@react-navigation/native';
// import {Colors} from '../../common/theme/colors';
// import {verticalScale} from '../../common/theme/responsive';
// import {styles} from './styles';
// import {supabase} from '../../config/supabase';
// import {useBackHandler} from '../../common/hooks/useBackHandler';

// const AssignWorkScreen = ({navigation}: any) => {
//   const [sareeList, setSareeList]: any = useState([]);
//   const [designList, setDesignList]: any = useState([]);
//   const [workerList, setWorkerList]: any = useState([]);

//   const [selectedSaree, setSelectedSaree]: any = useState(null);
//   const [selectedDesign, setSelectedDesign]: any = useState(null);
//   const [selectedWorker, setSelectedWorker]: any = useState(null);

//   const [qty, setQty] = useState('');
//   const [loading, setLoading] = useState(false);

//   const [refreshing, setRefreshing] = useState(false);
//   const [initialLoading, setInitialLoading] = useState(true);

//   useBackHandler(() => {
//     navigation.navigate('Dashboard');
//     return true;
//   });

//   useFocusEffect(
//     useCallback(() => {
//       loadAll();
//     }, []),
//   );

//   const totalButa =
//     Number(qty || 0) * Number(selectedDesign?.buta_per_saree || 0);

//   // 🔥 LOAD ALL DATA
//   const loadAll = async () => {
//     try {
//       const [sareeRes, workerRes] = await Promise.all([
//         supabase
//           .from('sarees')
//           .select('*')
//           .order('created_at', {ascending: false}),

//         supabase
//           .from('workers')
//           .select('*')
//           .order('created_at', {ascending: false}),
//       ]);

//       setSareeList(sareeRes.data || []);
//       setWorkerList(workerRes.data || []);
//     } catch (err) {
//       console.log(err);
//     } finally {
//       setInitialLoading(false);
//       setRefreshing(false);
//     }
//   };

//   // 🔄 PULL TO REFRESH
//   const onRefresh = useCallback(() => {
//     setRefreshing(true);
//     loadAll();
//   }, []);

//   const getDesigns = async (id: number) => {
//     try {
//       const {data} = await supabase
//         .from('designs')
//         .select('*')
//         .eq('saree_id', id);

//       setDesignList(data || []);
//     } catch (err) {
//       console.log(err);
//     }
//   };

//   const shareWhatsApp = async () => {
//     try {
//       if (!selectedSaree || !selectedDesign || !selectedWorker || !qty) {
//         Alert.alert('Please fill all details');
//         return;
//       }

//       const message = `
// 🧵 Saree Work Details

// 👤 Worker : ${selectedWorker?.name}
// 👗 Saree : ${selectedSaree?.name}
// 🎨 Design : ${selectedDesign?.design_name}
// 📦 Qty : ${qty}
// 🧮 Total Buta : ${totalButa}
//       `;

//       await Share.open({message});
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   const saveAssignment = async () => {
//     try {
//       if (!selectedSaree || !selectedDesign || !selectedWorker || !qty) {
//         Alert.alert('Please fill all details');
//         return;
//       }

//       setLoading(true);

//       const payload = {
//         saree_id: Number(selectedSaree.id),
//         saree_name: selectedSaree.name,

//         design_id: Number(selectedDesign.id),
//         design_name: selectedDesign.design_name,

//         worker_id: Number(selectedWorker.id),
//         worker_name: selectedWorker.name,

//         saree_qty: Number(qty),
//         total_buta: Number(totalButa),

//         status: 'Pending',
//       };

//       const {error} = await supabase.from('assignments').insert([payload]);

//       if (error) {
//         Alert.alert(error.message);
//         return;
//       }

//       Alert.alert('Work Assigned Successfully');

//       setSelectedSaree(null);
//       setSelectedDesign(null);
//       setSelectedWorker(null);
//       setDesignList([]);
//       setQty('');
//     } catch (err) {
//       console.log(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <StatusBar backgroundColor={Colors.black[14]} barStyle="light-content" />

//       <View style={styles.header}>
//         <Text style={styles.headerTitle}>Assign Work</Text>
//       </View>

//       {initialLoading ? (
//         <View style={{marginTop: 40, alignItems: 'center'}}>
//           <ActivityIndicator size="large" color={Colors.black[14]} />
//           <Text style={{marginTop: 10, color: Colors.gray}}>
//             Loading Data...
//           </Text>
//         </View>
//       ) : (
//         <ScrollView
//           refreshControl={
//             <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
//           }
//           showsVerticalScrollIndicator={false}
//           contentContainerStyle={{paddingBottom: verticalScale(40)}}>
//           <View style={styles.formContainer}>
//             <Text style={styles.label}>Select Saree</Text>

//             <Dropdown
//               style={styles.dropdown}
//               data={sareeList}
//               labelField="name"
//               valueField="id"
//               placeholder="Choose Saree"
//               placeholderStyle={styles.placeholder}
//               value={selectedSaree?.id}
//               onChange={item => {
//                 setSelectedSaree(item);
//                 setSelectedDesign(null);
//                 getDesigns(item.id);
//               }}
//             />

//             {selectedSaree?.image && (
//               <Image
//                 source={{uri: selectedSaree.image}}
//                 style={styles.previewImage}
//               />
//             )}

//             <Text style={styles.label}>Select Design</Text>

//             <Dropdown
//               style={styles.dropdown}
//               data={designList}
//               labelField="design_name"
//               valueField="id"
//               placeholder="Choose Design"
//               placeholderStyle={styles.placeholder}
//               value={selectedDesign?.id}
//               onChange={setSelectedDesign}
//             />

//             <Text style={styles.label}>Select Worker</Text>

//             <Dropdown
//               style={styles.dropdown}
//               data={workerList}
//               labelField="name"
//               valueField="id"
//               placeholder="Choose Worker"
//               placeholderStyle={styles.placeholder}
//               value={selectedWorker?.id}
//               onChange={setSelectedWorker}
//             />

//             <Text style={styles.label}>Quantity</Text>

//             <TextInput
//               placeholder="Enter Qty"
//               keyboardType="numeric"
//               style={styles.input}
//               value={qty}
//               onChangeText={setQty}
//             />

//             <View style={styles.totalCard}>
//               <Text style={styles.totalTitle}>Total Buta</Text>
//               <Text style={styles.totalValue}>{totalButa}</Text>
//             </View>

//             <TouchableOpacity
//               style={[
//                 styles.saveBtn,
//                 (loading ||
//                   !selectedSaree ||
//                   !selectedDesign ||
//                   !selectedWorker ||
//                   !qty) && {
//                   opacity: 0.5,
//                 },
//               ]}
//               disabled={loading}
//               onPress={saveAssignment}>
//               <Text style={styles.saveText}>
//                 {loading ? 'Saving...' : 'Save Assignment'}
//               </Text>
//             </TouchableOpacity>
//           </View>
//         </ScrollView>
//       )}
//     </View>
//   );
// };

// export default AssignWorkScreen;
import React, {useState, useCallback} from 'react';

import {
  View,
  Text,
  StatusBar,
  TouchableOpacity,
  Image,
  ScrollView,
  Alert,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';

import {Dropdown} from 'react-native-element-dropdown';
import {useFocusEffect} from '@react-navigation/native';
import {Colors} from '../../common/theme/colors';
import {verticalScale} from '../../common/theme/responsive';
import {styles} from './styles';
import {supabase} from '../../config/supabase';
import {useBackHandler} from '../../common/hooks/useBackHandler';

const AssignWorkScreen = ({navigation}: any) => {
  const [sareeList, setSareeList]: any = useState([]);
  const [workerList, setWorkerList]: any = useState([]);

  const [selectedSaree, setSelectedSaree]: any = useState(null);
  const [selectedWorker, setSelectedWorker]: any = useState(null);

  const [loading, setLoading] = useState(false);

  const [refreshing, setRefreshing] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);

  useBackHandler(() => {
    navigation.navigate('Dashboard');
    return true;
  });

  useFocusEffect(
    useCallback(() => {
      loadAll();
    }, []),
  );

  // 🔥 LOAD ALL DATA
  const loadAll = async () => {
    try {
      const [sareeRes, workerRes] = await Promise.all([
        supabase
          .from('sarees')
          .select('*')
          .order('created_at', {ascending: false}),

        supabase
          .from('workers')
          .select('*')
          .order('created_at', {ascending: false}),
      ]);

      setSareeList(sareeRes.data || []);
      setWorkerList(workerRes.data || []);
    } catch (err) {
      console.log(err);
    } finally {
      setInitialLoading(false);
      setRefreshing(false);
    }
  };

  // 🔄 PULL TO REFRESH
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    loadAll();
  }, []);

  const saveAssignment = async () => {
    try {
      if (!selectedSaree || !selectedWorker) {
        Alert.alert('Please fill all details');
        return;
      }

      setLoading(true);

      const payload = {
        saree_id: Number(selectedSaree.id),
        saree_name: selectedSaree.name,
        saree_qty: Number(selectedSaree.quantity || 0),
        worker_id: Number(selectedWorker.id),
        worker_name: selectedWorker.name,
        status: 'Pending',
      };
      console.log('dfsDasdD', payload);

      const {error} = await supabase.from('assignments').insert([payload]);

      if (error) {
        Alert.alert(error.message);
        return;
      }

      Alert.alert('Work Assigned Successfully');

      setSelectedSaree(null);
      setSelectedWorker(null);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={Colors.black[14]} barStyle="light-content" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Assign Work</Text>
      </View>

      {initialLoading ? (
        <View style={{marginTop: 40, alignItems: 'center'}}>
          <ActivityIndicator size="large" color={Colors.black[14]} />
          <Text style={{marginTop: 10, color: Colors.gray}}>
            Loading Data...
          </Text>
        </View>
      ) : (
        <ScrollView
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{paddingBottom: verticalScale(40)}}>
          <View style={styles.formContainer}>
            <Text style={styles.label}>Select Saree</Text>

            <Dropdown
              style={styles.dropdown}
              data={sareeList}
              labelField="name"
              valueField="id"
              placeholder="Choose Saree"
              placeholderStyle={styles.placeholder}
              value={selectedSaree?.id}
              onChange={item => {
                setSelectedSaree(item);
              }}
            />

            {selectedSaree?.image && (
              <Image
                source={{uri: selectedSaree.image}}
                style={styles.previewImage}
              />
            )}

            <Text style={styles.label}>Select Worker</Text>

            <Dropdown
              style={styles.dropdown}
              data={workerList}
              labelField="name"
              valueField="id"
              placeholder="Choose Worker"
              placeholderStyle={styles.placeholder}
              value={selectedWorker?.id}
              onChange={setSelectedWorker}
            />

            <TouchableOpacity
              style={[
                styles.saveBtn,
                (loading || !selectedSaree || !selectedWorker) && {
                  opacity: 0.5,
                },
              ]}
              disabled={loading}
              onPress={saveAssignment}>
              <Text style={styles.saveText}>
                {loading ? 'Saving...' : 'Save Assignment'}
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      )}
    </View>
  );
};

export default AssignWorkScreen;
