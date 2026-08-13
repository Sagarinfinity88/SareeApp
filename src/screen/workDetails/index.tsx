// import React, {useState, useCallback} from 'react';

// import {
//   View,
//   Text,
//   StatusBar,
//   Image,
//   TouchableOpacity,
//   ScrollView,
//   Alert,
//   RefreshControl,
//   ActivityIndicator,
// } from 'react-native';

// import Share from 'react-native-share';
// import {Colors} from '../../common/theme/colors';
// import {styles} from './styles';
// import {supabase} from '../../config/supabase';
// import {useBackHandler} from '../../common/hooks/useBackHandler';

// const WorkDetailsScreen = ({route, navigation}: any) => {
//   const data = route?.params?.item;

//   const [status, setStatus] = useState(data?.status);
//   const [refreshing, setRefreshing] = useState(false);
//   const [loading, setLoading] = useState(false);

//   useBackHandler(() => {
//     navigation.navigate('WorkListScreen');
//     return true;
//   });

//   // optional: refresh function (future proof)
//   const onRefresh = useCallback(async () => {
//     try {
//       setRefreshing(true);

//       // if you want latest data from DB
//       const {data: updated} = await supabase
//         .from('assignments')
//         .select('*')
//         .eq('id', data.id)
//         .single();

//       if (updated) {
//         setStatus(updated.status);
//       }
//     } catch (err) {
//       console.log(err);
//     } finally {
//       setRefreshing(false);
//     }
//   }, []);

//   const shareWhatsApp = async () => {
//     try {
//       await Share.open({
//         title: 'Saree Work Details',
//         message: `
// 🧵 Saree Work Details

// 👤 Worker : ${data?.workers?.name}
// 👗 Saree : ${data?.sarees?.name}
// 🎨 Design : ${data?.designs?.design_name}
// 📦 Saree Qty : ${data?.saree_qty}
// ✨ Total Buta : ${data?.total_buta}
// 📌 Status : ${status}
//         `,
//         urls: [data?.designs?.image],
//       });
//     } catch (error) {
//       console.log('SHARE ERROR => ', error);
//     }
//   };

//   const deleteAssignment = async () => {
//     try {
//       setLoading(true);

//       const {error} = await supabase
//         .from('assignments')
//         .delete()
//         .eq('id', data.id);

//       if (!error) {
//         Alert.alert('Assignment Deleted');
//         navigation.goBack();
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   const updateStatus = async () => {
//     try {
//       setLoading(true);

//       const {error} = await supabase
//         .from('assignments')
//         .update({status: 'Completed'})
//         .eq('id', data.id);

//       if (!error) {
//         setStatus('Completed');
//         Alert.alert('Work Completed');
//         navigation.goBack();
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <StatusBar backgroundColor={Colors.black[14]} barStyle="light-content" />

//       <View style={styles.header}>
//         <Text style={styles.headerTitle}>Work Details</Text>
//       </View>

//       {loading && (
//         <ActivityIndicator
//           size="large"
//           color={Colors.black[14]}
//           style={{marginTop: 20}}
//         />
//       )}

//       <ScrollView
//         showsVerticalScrollIndicator={false}
//         refreshControl={
//           <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
//         }>
//         <Image source={{uri: data?.designs?.image}} style={styles.image} />

//         <View style={styles.content}>
//           <Text style={styles.saree}>{data?.sarees?.name}</Text>

//           <Text style={styles.detail}>
//             Design : {data?.designs?.design_name}
//           </Text>

//           <Text style={styles.detail}>Worker : {data?.workers?.name}</Text>

//           <Text style={styles.detail}>Saree Qty : {data?.saree_qty}</Text>

//           <Text style={styles.detail}>Total Buta : {data?.total_buta}</Text>

//           <View
//             style={[
//               styles.statusContainer,
//               {
//                 backgroundColor: status === 'Pending' ? '#E67E22' : '#27AE60',
//               },
//             ]}>
//             <Text style={styles.statusText}>{status}</Text>
//           </View>

//           {status === 'Pending' && (
//             <TouchableOpacity
//               style={styles.completeBtn}
//               onPress={updateStatus}
//               disabled={loading}>
//               <Text style={styles.completeText}>Mark Completed</Text>
//             </TouchableOpacity>
//           )}

//           <TouchableOpacity style={styles.shareBtn} onPress={shareWhatsApp}>
//             <Text style={styles.shareText}>Share WhatsApp</Text>
//           </TouchableOpacity>

//           <TouchableOpacity
//             style={styles.deleteBtn}
//             onPress={deleteAssignment}
//             disabled={loading}>
//             <Text style={styles.deleteText}>Delete Assignment</Text>
//           </TouchableOpacity>
//         </View>
//       </ScrollView>
//     </View>
//   );
// };

// export default WorkDetailsScreen;
import React, {useState, useCallback, useEffect, useRef} from 'react';

import {
  View,
  Text,
  StatusBar,
  Image,
  TouchableOpacity,
  ScrollView,
  Alert,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';

import Share from 'react-native-share';
import {Colors} from '../../common/theme/colors';
import {styles} from './styles';
import {supabase} from '../../config/supabase';
import {useBackHandler} from '../../common/hooks/useBackHandler';
import RNFS from 'react-native-fs';
import {generatePDF} from 'react-native-html-to-pdf';
const WorkDetailsScreen = ({route, navigation}: any) => {
  const data = route?.params?.item;

  const [status, setStatus] = useState(data?.status);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [designs, setDesigns] = useState<any[]>([]);
  const [grandTotal, setGrandTotal] = useState(0);

  const fetchDesigns = useCallback(async () => {
    try {
      const {data: designData, error} = await supabase
        .from('designs')
        .select('*')
        .eq('saree_id', data.saree_id);

      if (error) {
        return;
      }

      setDesigns(designData || []);

      const sareeQty = Number(data?.saree_qty || 0);

      let total = 0;

      designData?.forEach(item => {
        total += Number(item.design_qty || 0) * sareeQty;
      });

      setGrandTotal(total);
    } catch (err) {
      console.log(err);
    }
  }, [data?.saree_id, data?.saree_qty]);

  useEffect(() => {
    fetchDesigns();
  }, [fetchDesigns]);

  useBackHandler(() => {
    navigation.navigate('WorkListScreen');
    return true;
  });

  // optional: refresh function (future proof)
  const onRefresh = useCallback(async () => {
    try {
      setRefreshing(true);

      // if you want latest data from DB
      const {data: updated} = await supabase
        .from('assignments')
        .select('*')
        .eq('id', data.id)
        .single();

      if (updated) {
        setStatus(updated.status);
      }
    } catch (err) {
      console.log(err);
    } finally {
      setRefreshing(false);
    }
  }, [data.id]);

  const fetchDesignPhoto = async (): Promise<any[]> => {
    try {
      const {data: designData, error} = await supabase
        .from('designs')
        .select('*')
        .eq('saree_id', data.saree_id);

      if (error) {
        return [];
      }

      return designData || [];
    } catch (err) {
      console.log(err);
      return [];
    }
  };

  const downloadImage = async (imageUrl: string) => {
    console.log('DOWNLOADING =>', imageUrl);

    const fileName = `${Date.now()}.jpg`;
    const localPath = `${RNFS.CachesDirectoryPath}/${fileName}`;

    await RNFS.downloadFile({
      fromUrl: imageUrl,
      toFile: localPath,
    }).promise;

    return `file://${localPath}`;
  };

  const shareWhatsApp = async () => {
    try {
      const designList = await fetchDesignPhoto();
      const sareeQty = Number(data?.saree_qty || data?.sarees?.quantity || 0);
      const workerName = data?.workers?.name || data?.worker_name || 'Unknown Worker';
      const sareeName = data?.sarees?.name || data?.saree_name || 'Unknown Saree';
      const statusLabel = status || data?.status || 'Pending';

      let pdfGrandTotal = 0;
      let designHtml = '';

      for (let i = 0; i < designList.length; i++) {
        const item = designList[i];
        const designQty = Number(item.design_qty || 0);
        const total = designQty * sareeQty;
        pdfGrandTotal += total;

        let images = [];
        try {
          images =
            typeof item.images === 'string'
              ? JSON.parse(item.images)
              : item.images || [];
        } catch {
          images = [];
        }

        const firstImage = images[0] ? await downloadImage(images[0]) : '';

        designHtml += `
    <div style="display:flex; align-items:center; margin-bottom:24px;">
      ${
        firstImage
          ? `
        <img
          src="${firstImage}"
          width="220"
          style="border-radius:16px; margin-right:16px;"
        />
      `
          : ''
      }
      <div>
        <p style="margin:0 0 8px 0; font-size:16px;"><strong>Design:</strong> ${item.design_name || `Design ${i + 1}`}</p>
        <p style="margin:0 0 4px 0;">Design Qty: ${designQty}</p>
        <p style="margin:0;">Total Buta: ${total}</p>
      </div>
    </div>
  `;
      }

      const sareeImage = data?.sarees?.image ? await downloadImage(data?.sarees?.image) : '';
      const html = `
<html>
  <body style="padding:24px; font-family:Arial, Helvetica, sans-serif; color:#1A1A1A;">
    <h1 style="margin-bottom:16px;">Saree Work Report</h1>

    <div style="margin-bottom:18px;">
      <p style="margin:0 0 8px 0;"><strong>Worker:</strong> ${workerName}</p>
      <p style="margin:0 0 8px 0;"><strong>Status:</strong> ${statusLabel}</p>
      <p style="margin:0 0 8px 0;"><strong>Saree:</strong> ${sareeName}</p>
      <p style="margin:0 0 8px 0;"><strong>Saree Qty:</strong> ${sareeQty}</p>
    </div>

    ${
      sareeImage
        ? `
      <div style="text-align:center; margin-bottom:24px;">
        <img src="${sareeImage}" width="320" style="border-radius:20px;" />
        <p style="margin:10px 0 0 0; font-size:14px;color:#555;">Saree Image</p>
      </div>
    `
        : ''
    }

    <hr style="margin:24px 0; border:none; border-top:1px solid #DDD;" />

    <h2 style="margin-bottom:14px;">Design Details</h2>
    ${designHtml || '<p style="margin:0;color:#555;">No design details available.</p>'}

    <hr style="margin:24px 0; border:none; border-top:1px solid #DDD;" />

    <h2 style="margin-bottom:8px;">Grand Total Buta: ${pdfGrandTotal}</h2>
  </body>
</html>
`;

      const pdf = await generatePDF({
        html,
        fileName: `saree_assignment_${Date.now()}`,
        directory: 'Documents',
      });

      if (!pdf?.filePath) {
        throw new Error('PDF generation failed');
      }

      const sharePath = `${RNFS.CachesDirectoryPath}/saree_assignment.pdf`;
      await RNFS.copyFile(pdf.filePath, sharePath);

      await Share.open({
        url: `file://${sharePath}`,
        type: 'application/pdf',
        title: 'Saree Work Report',
      });
    } catch (error) {
      console.log('PDF SHARE ERROR => ', error);
      Alert.alert('Unable to generate PDF', 'Please try again.');
    }
  };
  // const shareWhatsApp = async () => {
  //   // const imageUrls = [
  //   //   data?.sarees?.image,
  //   //   ...designs.flatMap(item => {
  //   //     try {
  //   //       return JSON.parse(item.images || '[]');
  //   //     } catch {
  //   //       return [];
  //   //     }
  //   //   }),
  //   // ];
  //   // console.log(imageUrls);

  //   // const localImages = await Promise.all(imageUrls.map(downloadImage));

  //   // console.log(localImages);

  //   try {
  //     const designs = await fetchDesignPhoto();
  //     const sareeQty = Number(data?.sarees?.quantity || 0);

  //     let grandTotal = 0;

  //     let message = `
  //   👗 Saree : ${data?.sarees?.name}
  //   📦 Saree Qty : ${sareeQty}
  //   📌 Status : ${status}
  //   👤 Worker: ${data?.workers?.name}
  //   `;
  //     designs?.forEach((item, index) => {
  //       const designQty = Number(item.design_qty || 0);
  //       const total = designQty * sareeQty;
  //       grandTotal += total;
  //       message += `
  //   📦 Design Qty : ${designQty}
  //   🖼 Design Image : Design ${index + 1}
  //   🧮 Total : ${designQty} * ${sareeQty} = ${total}
  //   `;
  //     });
  //     message += `
  //   🔥 Grand Total Buta : ${grandTotal}
  //   `;
  //     const imageUrls = [
  //       data?.sarees?.image,
  //       ...designs.flatMap(item => {
  //         try {
  //           const imgs =
  //             typeof item.images === 'string'
  //               ? JSON.parse(item.images)
  //               : item.images;

  //           return Array.isArray(imgs) ? imgs : [imgs];
  //         } catch {
  //           return [];
  //         }
  //       }),
  //     ].filter(Boolean);

  //     console.log('IMAGE URLS =>', imageUrls);
  //     const localImages = await Promise.all(
  //       imageUrls.map(url => downloadImage(url)),
  //     );
  //     await Share.open({
  //       message,
  //       urls: localImages,
  //       type: 'image/*',
  //     });
  //   } catch (error) {
  //     console.log('SHARE ERROR => ', error);
  //   }
  // };

  const deleteAssignment = async () => {
    try {
      setLoading(true);

      const {error} = await supabase
        .from('assignments')
        .delete()
        .eq('id', data.id);

      if (!error) {
        Alert.alert('Assignment Deleted');
        navigation.goBack();
      }
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async () => {
    try {
      setLoading(true);

      const {error} = await supabase
        .from('assignments')
        .update({status: 'Completed'})
        .eq('id', data.id);

      if (!error) {
        setStatus('Completed');
        Alert.alert('Work Completed');
        navigation.goBack();
      }
    } finally {
      setLoading(false);
    }
  };

  const viewRef = useRef(null);
  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={Colors.black[14]} barStyle="light-content" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Work Details</Text>
      </View>

      {loading && (
        <ActivityIndicator
          size="large"
          color={Colors.black[14]}
          style={styles.reportLoading}
        />
      )}

      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }>
        <Image source={{uri: data?.sarees?.image}} style={styles.image} />

        <View ref={viewRef} collapsable={false} style={styles.content}>
          <Text style={styles.saree}>{data?.sarees?.name}</Text>

          {/* <Text style={styles.detail}>
            Design : {data?.designs?.design_name}
          </Text> */}

          <Text style={styles.detail}>Worker : {data?.workers?.name}</Text>

          <Text style={styles.detail}>Saree Qty : {data?.saree_qty}</Text>
          {designs?.map((item: any, index) => {
            const total =
              Number(item.design_qty || 0) * Number(data?.saree_qty || 0);

            return (
              <View key={index} style={styles.designCard}>
                <Image
                  source={{uri: JSON.parse(item.images)[0]}}
                  style={styles.designImage}
                />
                <View style={styles.designMeta}>
                  <Text style={styles.detail}>
                    Design Qty : {item.design_qty}
                  </Text>

                  <Text style={styles.detail}>Total Buta : {total}</Text>
                </View>
              </View>
            );
          })}

          <Text style={[styles.detail, styles.totalText]}>
            Grand Total Buta : {grandTotal}
          </Text>
          {/* <Text style={styles.detail}>Total Buta : {data?.total_buta}</Text> */}

          <View
            style={[
              styles.statusContainer,
              status === 'Pending' ? styles.pendingStatus : styles.completedStatus,
            ]}>
            <Text style={styles.statusText}>{status}</Text>
          </View>

          {status === 'Pending' && (
            <TouchableOpacity
              style={styles.completeBtn}
              onPress={updateStatus}
              disabled={loading}>
              <Text style={styles.completeText}>Mark Completed</Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity style={styles.shareBtn} onPress={shareWhatsApp}>
            <Text style={styles.shareText}>Share WhatsApp</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.deleteBtn}
            onPress={deleteAssignment}
            disabled={loading}>
            <Text style={styles.deleteText}>Delete Assignment</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default WorkDetailsScreen;
