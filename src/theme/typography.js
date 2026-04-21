import { colors } from './colors';

export const typography = {
  screenTitle: {
    fontSize: 26,
    fontFamily: 'Inter_700Bold',
    textAlign: 'center',
    color: colors.text,
    letterSpacing: -0.5,
  },
  screenSubtitle: {
    fontSize: 16,
    fontFamily: 'Inter_400Regular',
    textAlign: 'center',
    color: colors.subText,
  },
  label: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: colors.text,
    marginBottom: 4,
  },
  inputField: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingTop: 10,
    paddingBottom: 10,
    paddingLeft: 12,
    paddingRight: 12,
    fontSize: 16,
    fontFamily: 'Inter_400Regular',
    color: colors.text,
    letterSpacing: 0,
  },
};
