import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import { Drawer } from 'expo-router/drawer';
import { useNavigation, DrawerActions } from '@react-navigation/native';
import { Pressable, Text, Platform, View, useWindowDimensions } from 'react-native';
import { HeaderButton, HeaderTitle, styles } from '../../components/ui/HeaderComponents';
import { useUserAge } from '@/src/hooks/useUserAge';
import { VerticalDrawerBar } from '@/src/components/Navigation/VerticalDrawerBar';

const isMobile = Platform.OS === 'ios' || Platform.OS === 'android';
const iconSize = isMobile ? 24 : 32;

const DrawerLayout = () => {
  const { shouldShowSocialTab, isLoggedIn } = useUserAge();
  const { width } = useWindowDimensions();
  const isDesktopWeb = Platform.OS === 'web' && width >= 1024;

  // Custom component for social drawer label
  const SocialDrawerLabel = (props: { color: string }) => {
    const { color } = props;
    const shouldShowRestriction = isLoggedIn && !shouldShowSocialTab;
    return (
      <View className="flex-row items-center">
        <Text 
          className="ml-4 text-lg font-medium"
          style={{ color: color, fontFamily: 'Roboto' }}
        >
          Social
        </Text>
        {shouldShowRestriction && (
          <Text className="text-xs text-black ml-1">
            (13+)
          </Text>
        )}
      </View>
    );
  };

  // ✅ Memoize the drawer toggle to prevent unnecessary re-renders
  const DrawerToggle = () => {
    const navigation = useNavigation();
    return (
      <Pressable
        onPress={() => navigation.dispatch(DrawerActions.toggleDrawer())}
        className={isMobile ? styles.mobileDrawerStyle : styles.desktopDrawerStyle}
      >
        <Text className={styles.drawerToggleText} numberOfLines={1}>
          PP
        </Text>
      </Pressable>
    );
  };
  const drawerContent = (
    <Drawer
      screenOptions={{
        drawerActiveTintColor: '#8d6346ff', // Active item color (brown)
        drawerInactiveTintColor: '#959F5C', // Inactive item color (green)
        drawerActiveBackgroundColor: '#959F5C', // Active item background (green)
        drawerInactiveBackgroundColor: '#E6e6fa', // Inactive item background (lavender)
        drawerStyle: {
          backgroundColor: '#fbfbfbff', // Drawer background (white)
          height: '90%', // Full height
        },
        drawerLabelStyle: {
          fontFamily: 'Roboto', // Use Roboto for drawer labels
          fontSize: 18, // Large but reasonable font size
          fontWeight: '500', // Medium weight
          marginLeft: 16, // Add space between icon and label
        },
        drawerItemStyle: {
          marginVertical: 4, // Add vertical spacing between items
          paddingVertical: 12, // Add padding within each item
          borderRadius: 8, // Round the active background
        },
        ...(isDesktopWeb && {
          headerShown: false,
          drawerStyle: { width: 0 },
          overlayColor: 'transparent',
          sceneContainerStyle: { backgroundColor: 'transparent' },
        }),
      }}
    >
      <Drawer.Screen
        name="index"
        options={{
          headerTitle: () => <HeaderTitle title="TemplateApp" />,
          drawerLabel: 'Home',
          drawerIcon: ({ size, color }) => (
            <Ionicons name="home-outline" size={iconSize} color={color} />
          ),
          headerLeft: () => <DrawerToggle />, 
          headerRight: () => (
            <Link href="/appInfo" asChild>
              <HeaderButton iconName="info-circle" />
            </Link>
          ),
          headerTitleAlign: 'center',
          headerStyle: styles.headerStyle,
        }}
      />
      <Drawer.Screen
        name="social"
        options={{
          headerTitle: () => <HeaderTitle title="Community" />,
          drawerLabel: SocialDrawerLabel,
          drawerIcon: ({ size, color }) => (
            <MaterialIcons name="person-outline" size={iconSize} color={color} />
          ),
          headerLeft: () => <DrawerToggle />, 
          headerRight: () => (
            <Link href="/editProfile" asChild>
              <HeaderButton iconName="user" />
            </Link>
          ),
          headerTitleAlign: 'center',
          headerStyle: styles.headerStyle,
        }}
      />
      <Drawer.Screen
        name="parallax"
        options={{
          headerTitle: () => <HeaderTitle title="Parallax" />,
          drawerLabel: 'Parallax',
          headerLeft: () => <DrawerToggle />,
          headerTitleAlign: 'center',
          headerStyle: styles.headerStyle,
        }}
      />
      <Drawer.Screen
        name="events"
        options={{
          headerTitle: () => <HeaderTitle title="Events" />,
          drawerLabel: 'Events',
          headerShown: true,
          headerLeft: () => <DrawerToggle />, 
          drawerIcon: ({ size, color }) => (
            <Ionicons name="trophy-outline" size={iconSize} color={color} />
          ),
          headerTitleAlign: 'center',
          headerStyle: styles.headerStyle,
        }}
      />
      <Drawer.Screen
        name="resources"
        options={{
          headerTitle: () => <HeaderTitle title="Resources" />,
          drawerLabel: 'Tools',
          headerLeft: () => <DrawerToggle />, 
          headerRight: () => (
            <Link href="/resourcesInfo" asChild>
              <HeaderButton iconName="wrench" />
            </Link>
          ),
          drawerIcon: ({ size, color }) => (
            <MaterialIcons name="build" size={iconSize} color={color} />
          ),
          headerTitleAlign: 'center',
          headerStyle: styles.headerStyle,
        }}
      />
    </Drawer>
  );

  if (isDesktopWeb) {
    return (
      <View className="flex-1 flex-row bg-themed">
        <View className="flex-1">{drawerContent}</View>
        <VerticalDrawerBar />
      </View>
    );
  }

  return drawerContent;
};

export default DrawerLayout;
