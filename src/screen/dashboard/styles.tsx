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

  headerContainer: {
    backgroundColor: Colors.black[14],
    paddingTop: verticalScale(60),
    paddingBottom: verticalScale(30),
    paddingHorizontal: scale(20),

    borderBottomLeftRadius: scale(25),
    borderBottomRightRadius: scale(25),
  },

  title: {
    fontSize: moderateScale(28),
    fontFamily: fonts.bold,
    color: Colors.white,
  },

  subTitle: {
    fontSize: moderateScale(15),
    fontFamily: fonts.medium,
    color: '#DDD',
    marginTop: verticalScale(2),
    marginBottom: verticalScale(20),
  },

  summaryMainContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: verticalScale(-30),
    paddingHorizontal: scale(20),
  },

  summaryCard: {
    width: '48%',
    backgroundColor: Colors.white,
    borderRadius: scale(18),
    paddingVertical: verticalScale(20),

    alignItems: 'center',

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },

  summaryCount: {
    fontSize: moderateScale(26),
    fontFamily: fonts.bold,
    color: Colors.black[14],
  },

  summaryLabel: {
    fontSize: moderateScale(14),
    fontFamily: fonts.medium,
    color: Colors.gray,
    marginTop: verticalScale(6),
  },

  scrollContainer: {
    paddingBottom: verticalScale(30),
  },

  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',

    paddingHorizontal: scale(20),
    marginTop: verticalScale(25),
  },

  cardContainer: {
    width: '47%',
    borderRadius: scale(20),

    paddingVertical: verticalScale(25),
    marginBottom: verticalScale(18),

    alignItems: 'center',

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.15,
    shadowRadius: 5,
    elevation: 5,
  },

  cardImage: {
    width: scale(60),
    height: scale(60),
    marginBottom: verticalScale(14),
  },

  cardTitle: {
    fontSize: moderateScale(16),
    fontFamily: fonts.semibold,
    color: Colors.white,
  },
});
