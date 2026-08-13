// import React, {useEffect, useState, useCallback} from 'react';

// import {
//   View,
//   Text,
//   StatusBar,
//   FlatList,
//   ActivityIndicator,
//   RefreshControl,
// } from 'react-native';

// import Ionicons from 'react-native-vector-icons/Ionicons';

// import {Colors} from '../../common/theme/colors';
// import {verticalScale} from '../../common/theme/responsive';
// import {styles} from './styles';
// import {supabase} from '../../config/supabase';
// import {useBackHandler} from '../../common/hooks/useBackHandler';

// import {useFocusEffect} from '@react-navigation/native';
// import {fonts} from '../../common/theme/fonts';
// const ReportsScreen = ({navigation}: any) => {
//   const [reports, setReports]: any = useState([]);

//   const [loading, setLoading] = useState(false);

//   const [refreshing, setRefreshing] = useState(false);

//   useBackHandler(() => {
//     navigation.navigate('Dashboard');
//     return true;
//   });

//   useFocusEffect(
//     useCallback(() => {
//       getReports();
//     }, []),
//   );

//   // 🔥 GET REPORTS
//   const getReports = async () => {
//     try {
//       setLoading(true);

//       const {data, error} = await supabase
//         .from('assignments')
//         .select('*')
//         .order('created_at', {
//           ascending: false,
//         });

//       if (error) {
//         console.log(error);
//         return;
//       }

//       if (data) {
//         const workerMap: any = {};

//         data.forEach((item: any) => {
//           const workerName = item.worker_name;

//           if (!workerMap[workerName]) {
//             workerMap[workerName] = {
//               id: workerName,
//               worker: workerName,
//               totalSaree: 0,
//               totalButa: 0,
//               completed: 0,
//               pending: 0,
//             };
//           }

//           workerMap[workerName].totalSaree += Number(item.saree_qty || 0);

//           workerMap[workerName].totalButa += Number(item.total_buta || 0);

//           if (item.status === 'Completed') {
//             workerMap[workerName].completed += 1;
//           } else {
//             workerMap[workerName].pending += 1;
//           }
//         });

//         setReports(Object.values(workerMap));
//       }
//     } catch (err) {
//       console.log(err);
//     } finally {
//       setLoading(false);
//       setRefreshing(false);
//     }
//   };

//   // 🔄 PULL TO REFRESH
//   const onRefresh = useCallback(() => {
//     setRefreshing(true);
//     getReports();
//   }, []);

//   // 📊 TOTALS
//   const totalSarees = reports.reduce(
//     (sum: number, item: any) => sum + item.totalSaree,
//     0,
//   );

//   const totalButa = reports.reduce(
//     (sum: number, item: any) => sum + item.totalButa,
//     0,
//   );

//   const renderItem = ({item}: any) => {
//     const workerName = item.worker?.trim() || 'Unknown Worker';
//     return (
//       <View style={styles.reportCard}>
//         <View style={styles.rowBetween}>
//           <View style={styles.rowCenter}>
//             <Ionicons
//               name="person-circle"
//               size={26}
//               color={Colors.yellow[10]}
//             />

//             <Text style={styles.workerName}>{workerName}</Text>
//           </View>

//           <View style={styles.butaBox}>
//             <Text style={styles.butaText}>{item.totalButa}</Text>
//           </View>
//         </View>

//         <View style={styles.detailsContainer}>
//           <Text style={styles.detailText}>Total Saree : {item.totalSaree}</Text>

//           <Text style={styles.detailText}>Completed : {item.completed}</Text>

//           <Text style={styles.detailText}>Pending : {item.pending}</Text>
//         </View>
//       </View>
//     );
//   };

//   return (
//     <View style={styles.container}>
//       <StatusBar backgroundColor={Colors.black[14]} barStyle="light-content" />
//       <View style={styles.header}>
//         <Text style={styles.headerTitle}>Reports</Text>
//         <Text style={styles.subTitle}>Worker Wise Production Report</Text>
//       </View>
//       <View style={styles.summaryContainer}>
//         <View style={styles.summaryCard}>
//           <Text style={styles.summaryLabel}>Total Sarees</Text>

//           <Text style={styles.summaryValue}>{totalSarees}</Text>
//         </View>

//         <View style={styles.summaryCard}>
//           <Text style={styles.summaryLabel}>Total Buta</Text>

//           <Text style={styles.summaryValue}>{totalButa}</Text>
//         </View>
//       </View>
//       {loading ? (
//         <View
//           style={{
//             marginTop: verticalScale(40),
//             alignItems: 'center',
//           }}>
//           <ActivityIndicator size="large" color={Colors.yellow[10]} />
//         </View>
//       ) : (
//         <FlatList
//           data={reports}
//           keyExtractor={(item: any, index: number) => `${item.worker}-${index}`}
//           renderItem={renderItem}
//           showsVerticalScrollIndicator={false}
//           contentContainerStyle={{
//             paddingBottom: verticalScale(30),
//           }}
//           refreshControl={
//             <RefreshControl
//               refreshing={refreshing}
//               onRefresh={onRefresh}
//               tintColor={Colors.yellow[10]}
//             />
//           }
//           ListEmptyComponent={() => (
//             <View
//               style={{
//                 alignItems: 'center',
//                 marginTop: verticalScale(50),
//               }}>
//               <Text
//                 style={{
//                   color: Colors.gray,
//                   fontSize: 16,
//                   fontFamily: fonts.regular,
//                 }}>
//                 No Reports Found
//               </Text>
//             </View>
//           )}
//         />
//       )}
//     </View>
//   );
// };

// export default ReportsScreen;
import React, {useState, useCallback} from 'react';

import {
  View,
  Text,
  StatusBar,
  FlatList,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';

import Ionicons from 'react-native-vector-icons/Ionicons';

import {Colors} from '../../common/theme/colors';
import {styles} from './styles';
import {supabase} from '../../config/supabase';
import {useBackHandler} from '../../common/hooks/useBackHandler';

import {useFocusEffect} from '@react-navigation/native';
const ReportsScreen = ({navigation}: any) => {
  const [reports, setReports]: any = useState([]);

  const [loading, setLoading] = useState(false);

  const [refreshing, setRefreshing] = useState(false);

  useBackHandler(() => {
    navigation.navigate('Dashboard');
    return true;
  });

  useFocusEffect(
    useCallback(() => {
      getReports();
    }, []),
  );

  // 🔥 GET REPORTS
  const getReports = async () => {
    try {
      setLoading(true);

      const {data, error} = await supabase
        .from('assignments')
        .select('*')
        .order('created_at', {
          ascending: false,
        });

      if (error) {
        console.log(error);
        return;
      }

      if (data) {
        const workerMap: any = {};

        data.forEach((item: any) => {
          const workerName =
            item.worker_name || item?.workers?.name || 'Unknown Worker';

          if (!workerMap[workerName]) {
            workerMap[workerName] = {
              id: workerName,
              worker: workerName,
              saree_name: item.saree_name || item?.sarees?.name || 'NA',
              totalSaree: 0,
              totalButa: 0,
              completed: 0,
              pending: 0,
            };
          }

          workerMap[workerName].totalSaree += Number(item.saree_qty || 0);
          workerMap[workerName].totalButa += Number(item.total_buta || 0);

          if (item.status === 'Completed') {
            workerMap[workerName].completed += 1;
          } else {
            workerMap[workerName].pending += 1;
          }
        });

        setReports(Object.values(workerMap));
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
    getReports();
  }, []);

  // 📊 TOTALS
  const totalSarees = reports.reduce(
    (sum: number, item: any) => sum + item.totalSaree,
    0,
  );

  const totalButa = reports.reduce(
    (sum: number, item: any) => sum + item.totalButa,
    0,
  );

  const totalCompleted = reports.reduce(
    (sum: number, item: any) => sum + item.completed,
    0,
  );

  const totalPending = reports.reduce(
    (sum: number, item: any) => sum + item.pending,
    0,
  );

  const renderEmptyComponent = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>No Reports Found</Text>
    </View>
  );

  const renderItem = ({item}: any) => {
    const workerName = item.worker?.trim() || 'Unknown Worker';
    return (
      <View style={styles.reportCard}>
        <View style={styles.rowBetween}>
          <View style={styles.rowCenter}>
            <Ionicons
              name="person-circle"
              size={26}
              color={Colors.yellow[10]}
            />

            <Text style={styles.workerName}>{workerName}</Text>
          </View>

          <View style={styles.butaBox}>
            <Text style={styles.butaText}>{item.totalButa}</Text>
          </View>
        </View>

        <View style={styles.detailsContainer}>
          <Text style={styles.detailText}>Saree Name : {item.saree_name}</Text>
          <Text style={styles.detailText}>Total Saree : {item.totalSaree}</Text>
          <Text style={styles.detailText}>Completed : {item.completed}</Text>
          <Text style={styles.detailText}>Pending : {item.pending}</Text>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={Colors.black[14]} barStyle="light-content" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Reports</Text>
        <Text style={styles.subTitle}>Worker Wise Production Report</Text>
      </View>
      <View style={styles.summaryContainer}>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>Total Sarees</Text>
          <Text style={styles.summaryValue}>{totalSarees}</Text>
        </View>

        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>Total Buta</Text>
          <Text style={styles.summaryValue}>{totalButa}</Text>
        </View>
      </View>
      <View style={[styles.summaryContainer, styles.sectionSpacing]}>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>Completed</Text>
          <Text style={styles.summaryValue}>{totalCompleted}</Text>
        </View>

        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>Pending</Text>
          <Text style={styles.summaryValue}>{totalPending}</Text>
        </View>
      </View>
      {loading ? (
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color={Colors.yellow[10]} />
        </View>
      ) : (
        <FlatList
          data={reports}
          keyExtractor={(item: any, index: number) => `${item.worker}-${index}`}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={Colors.yellow[10]}
            />
          }
          ListEmptyComponent={renderEmptyComponent}
        />
      )}
    </View>
  );
};

export default ReportsScreen;
