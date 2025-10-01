import { Image } from 'expo-image';
import { Platform, StyleSheet } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Link } from 'expo-router';

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }>

      <ThemedView style={[styles.header,styles.headerContainer]}>
        
        <ThemedView style={[styles.left,styles.headerContainer]}>
          <Image
          source= {require('@/assets/images/free-chevron-down-icon-svg-download-png-2202822.png')}
          style={styles.iconChevron}
          />
          <ThemedText type='defaultSemiBold' darkColor='#FFFFFFF'> José de Tal </ThemedText>
        </ThemedView>
        <view>
          <Image
          source={require('@/assets/images/Bell-4039_13048.png')}
          style={styles.iconBell}
          />
        </view>
      </ThemedView>
      <ThemedView style={styles.featuredContainer}>
        <table>
           
        </table>
      </ThemedView>
      <ThemedView style={styles.A}>
        <Link href="/modal">
          <Link.Trigger>
            <ThemedText type="subtitle">Step 2: Explore</ThemedText>
          </Link.Trigger>
          <Link.Preview />
          <Link.Menu>
            <Link.MenuAction title="Action" icon="cube" onPress={() => alert('Action pressed')} />
            <Link.MenuAction
              title="Share"
              icon="square.and.arrow.up"
              onPress={() => alert('Share pressed')}
            />
            <Link.Menu title="More" icon="ellipsis">
              <Link.MenuAction
                title="Delete"
                icon="trash"
                destructive
                onPress={() => alert('Delete pressed')}
              />
            </Link.Menu>
          </Link.Menu>
        </Link>

        <ThemedText>
          {`Tap the Explore tab to learn more about what's included in this starter app.`}
        </ThemedText>
      </ThemedView>
      <ThemedView style={styles.A}>
        <ThemedText type="subtitle">Step 3: Get a fresh start</ThemedText>
        <ThemedText>
          {`When you're ready, run `}
          <ThemedText type="defaultSemiBold">npm run reset-project</ThemedText> to get a fresh{' '}
          <ThemedText type="defaultSemiBold">app</ThemedText> directory. This will move the current{' '}
          <ThemedText type="defaultSemiBold">app</ThemedText> to{' '}
          <ThemedText type="defaultSemiBold">app-example</ThemedText>.
        </ThemedText>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 8
  },
  featuredContainer: {
    
    alignSelf: 'center',
    height:180,
    width: "100%",
    backgroundColor: '#c0c0c0ff'
  },
  header: {
    height: 100,
    borderColor: '#02F7FF',
    borderBottomWidth: 5,
    width: "100%"
  },
  headerContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#A4A4A4',
    
  },
  left: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconChevron: {
    height: 48,
    width: 48,
  },
  iconBell:{
    height: 48,
    width: 48,
    right: 0  // distância da borda direita
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
  A: {

  }
  
});
