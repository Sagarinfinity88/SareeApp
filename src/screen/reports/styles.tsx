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
  subTitle: {
    marginTop: verticalScale(6),
    fontSize: moderateScale(14),
    fontFamily: fonts.medium,
    color: '#DDD',
  },
  summaryContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: scale(20),
    marginTop: verticalScale(20),
  },
  summaryCard: {
    flex: 1,
    backgroundColor: Colors.white,
    marginHorizontal: scale(5),
    borderRadius: scale(16),
    paddingVertical: verticalScale(20),
    alignItems: 'center',
    elevation: 3,
  },
  sectionSpacing: {
    marginTop: verticalScale(10),
  },
  loaderContainer: {
    marginTop: verticalScale(40),
    alignItems: 'center',
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: verticalScale(50),
  },
  emptyText: {
    color: Colors.gray,
    fontSize: moderateScale(16),
    fontFamily: fonts.regular,
  },
  listContent: {
    paddingBottom: verticalScale(30),
  },
  summaryLabel: {
    fontSize: moderateScale(14),
    fontFamily: fonts.medium,
    color: Colors.gray,
  },
  summaryValue: {
    marginTop: verticalScale(10),
    fontSize: moderateScale(28),
    fontFamily: fonts.bold,
    color: Colors.black[14],
  },
  reportCard: {
    backgroundColor: Colors.white,
    marginHorizontal: scale(20),
    marginTop: verticalScale(18),
    borderRadius: scale(18),
    padding: scale(18),
    elevation: 3,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rowCenter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  workerName: {
    marginLeft: scale(8),
    fontSize: moderateScale(17),
    fontFamily: fonts.bold,
    color: Colors.black[14],
  },
  butaBox: {
    backgroundColor: '#27AE60',
    borderRadius: scale(12),
    paddingHorizontal: scale(14),
    paddingVertical: verticalScale(6),
  },
  butaText: {
    color: Colors.white,
    fontFamily: fonts.bold,
    fontSize: moderateScale(13),
  },
  detailsContainer: {
    marginTop: verticalScale(15),
  },
  detailText: {
    marginTop: verticalScale(8),
    fontSize: moderateScale(14),
    fontFamily: fonts.medium,
    color: Colors.gray,
  },
});
