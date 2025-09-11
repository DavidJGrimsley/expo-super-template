import { forwardRef } from 'react';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Pressable, Text, Platform } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';

const isMobile = Platform.OS === 'ios' || Platform.OS === 'android';
const isWeb = Platform.OS === 'web';
const headerHeight = isMobile ? hp(10) : hp(9);

interface HeaderButtonProps {
  onPress?: () => void;
  iconName?: keyof typeof FontAwesome.glyphMap;
}

interface HeaderTitleProps {
  title: string;
}

export const HeaderButton = forwardRef<typeof Pressable, HeaderButtonProps>(
  ({ onPress, iconName = "info-circle" }, ref) => {
    return (
      <Pressable onPress={onPress} className="mr-4">
        {({ pressed }) => (
          <FontAwesome
            name={iconName}
            size={25}
            color="#141115ff"
            style={{
              opacity: pressed ? 0.5 : 1,
            }}
          />
        )}
      </Pressable>
    );
  }
);

// ✅ Reusable HeaderTitle component with web fallback fonts
export const HeaderTitle = ({ title }: HeaderTitleProps) => (
  <Text 
    className={`text-white text-center ${
      isMobile 
        ? 'text-3xl pt-4' 
        : 'text-4xl pt-4'
    }`}
    style={{
      fontFamily: 'Knewave',
      textShadowColor: '#959F5C',
      textShadowOffset: { width: 2, height: 2 },
      textShadowRadius: 1,
      ...(isWeb && {
        fontFamily: 'Georgia, serif', // Fallback for Knewave
      }),
    }}
  >
    {title}
  </Text>
);

HeaderButton.displayName = 'HeaderButton';
HeaderTitle.displayName = 'HeaderTitle';

export const styles = {
  desktopDrawerStyle: 'm-3 bg-purple-300 rounded-md px-3 py-1 pt-3 pl-4 items-center justify-center min-w-4',
  mobileDrawerStyle: 'm-3 bg-purple-300 rounded-md px-3 pt-4 pl-4 items-center justify-center min-w-3',
  drawerToggleText: 'text-black text-xs font-mono',
  headerStyle: {
    height: headerHeight,
    backgroundColor: '#582a5a',
    ...(isWeb && {
      boxShadow: '0 2px 4px #959F5C40',
    }),
  },
};
