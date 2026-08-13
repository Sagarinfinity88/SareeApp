import {StyleSheet} from 'react-native';
import {Colors} from '../../common/theme/colors';
import {
  moderateScale,
  scale,
  verticalScale,
} from '../../common/theme/responsive';
import {fonts} from '../../common/theme/fonts';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
  },
  header: {
    backgroundColor: Colors.black[14],
    paddingTop: verticalScale(55),
    paddingBottom: verticalScale(22),
    paddingHorizontal: scale(20),
    borderBottomLeftRadius: scale(25),
    borderBottomRightRadius: scale(25),
  },
  headerTitle: {
    fontSize: moderateScale(24),
    fontFamily: fonts.bold,
    color: Colors.white,
  },
  image: {
    width: '100%',
    height: verticalScale(400),
    marginTop: verticalScale(16),
    resizeMode: 'cover',
  },
  content: {
    padding: scale(20),
  },
  saree: {
    fontSize: moderateScale(24),
    fontFamily: fonts.bold,
    color: Colors.black[14],
  },
  detail: {
    marginTop: verticalScale(12),
    fontSize: moderateScale(15),
    fontFamily: fonts.medium,
    color: Colors.gray,
  },
  statusContainer: {
    marginTop: verticalScale(20),
    paddingVertical: verticalScale(10),
    borderRadius: scale(12),
    alignItems: 'center',
  },
  pendingStatus: {
    backgroundColor: '#E67E22',
  },
  completedStatus: {
    backgroundColor: '#27AE60',
  },
  statusText: {
    color: Colors.white,
    fontFamily: fonts.semibold,
  },
  completeBtn: {
    backgroundColor: '#27AE60',
    borderRadius: scale(14),
    height: verticalScale(55),
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: verticalScale(25),
  },
  completeText: {
    color: Colors.white,
    fontFamily: fonts.bold,
    fontSize: moderateScale(16),
  },
  shareBtn: {
    backgroundColor: '#25D366',
    borderRadius: scale(14),
    height: verticalScale(55),
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: verticalScale(16),
  },
  shareText: {
    color: Colors.white,
    fontFamily: fonts.bold,
    fontSize: moderateScale(16),
  },
  reportLoading: {
    marginTop: verticalScale(20),
  },
  designCard: {
    marginTop: verticalScale(10),
    padding: verticalScale(10),
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: scale(8),
    flexDirection: 'row',
    alignItems: 'center',
  },
  designImage: {
    width: verticalScale(100),
    height: verticalScale(100),
    borderRadius: scale(8),
  },
  designMeta: {
    marginLeft: scale(15),
    flex: 1,
  },
  totalText: {
    marginTop: verticalScale(15),
  },
  deleteBtn: {
    backgroundColor: '#E74C3C',
    paddingVertical: verticalScale(14),
    borderRadius: 12,
    alignItems: 'center',
    marginTop: verticalScale(15),
  },
  deleteText: {
    color: Colors.white,
    fontSize: 16,
    fontFamily: fonts.bold,
  },
});
