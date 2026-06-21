import { StyleSheet } from 'react-native';
import { Colors } from '../../common/theme/colors';
import {
  moderateScale,
  scale,
  verticalScale,
} from '../../common/theme/responsive';
import { fonts } from '../../common/theme/fonts';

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
  subTitle: {
    marginTop: verticalScale(6),
    fontSize: moderateScale(14),
    fontFamily: fonts.medium,
    color: '#DDD',
  },
  formContainer: {
    paddingHorizontal: scale(20),
    marginTop: verticalScale(20),
  },
  label: {
    fontSize: moderateScale(14),
    fontFamily: fonts.semibold,
    color: Colors.black[14],
    marginBottom: verticalScale(10),
    marginTop: verticalScale(10),
  },
  input: {
    backgroundColor: Colors.white,
    borderRadius: scale(14),
    paddingHorizontal: scale(15),
    height: verticalScale(55),
    fontFamily: fonts.medium,
    elevation: 2,
  },
  addBtn: {
    backgroundColor: '#27AE60',
    borderRadius: scale(14),
    height: verticalScale(55),
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: verticalScale(25),
  },
  addText: {
    color: Colors.white,
    fontFamily: fonts.bold,
    fontSize: moderateScale(16),
  },
  workerCard: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    marginHorizontal: scale(20),
    marginTop: verticalScale(15),
    borderRadius: scale(16),
    padding: scale(16),
    alignItems: 'center',
    elevation: 3,
  },
  workerName: {
    fontSize: moderateScale(16),
    fontFamily: fonts.bold,
    color: Colors.black[14],
  },
  phone: {
    marginTop: verticalScale(5),
    fontSize: moderateScale(13),
    fontFamily: fonts.medium,
    color: Colors.gray,
  },
  deleteBtn: {
    width: scale(42),
    height: scale(42),
    borderRadius: scale(12),
    backgroundColor: '#E74C3C',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
