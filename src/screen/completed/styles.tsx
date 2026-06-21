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

  card: {
    flexDirection: 'row',

    backgroundColor: Colors.white,

    marginHorizontal: scale(20),

    marginTop: verticalScale(18),

    borderRadius: scale(16),

    padding: scale(12),

    elevation: 4,

    alignItems: 'center',
  },

  image: {
    width: scale(90),

    height: scale(90),

    borderRadius: scale(12),

    marginRight: scale(14),
  },

  contentContainer: {
    flex: 1,
  },

  sareeName: {
    fontSize: moderateScale(17),

    fontFamily: fonts.bold,

    color: Colors.black[14],
  },

  detailText: {
    marginTop: verticalScale(5),

    fontFamily: fonts.medium,

    color: Colors.gray,

    fontSize: moderateScale(13),
  },

  statusContainer: {
    backgroundColor: '#27AE60',

    paddingHorizontal: scale(12),

    height: verticalScale(30),

    borderRadius: scale(10),

    justifyContent: 'center',

    alignItems: 'center',
  },

  statusText: {
    color: Colors.white,

    fontFamily: fonts.semibold,

    fontSize: moderateScale(12),
  },
});
