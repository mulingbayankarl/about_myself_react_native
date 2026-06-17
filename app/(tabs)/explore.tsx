import { Image } from 'expo-image';
import { Platform, StyleSheet, Pressable, Linking, Alert } from 'react-native';

import { Collapsible } from '@/components/ui/collapsible';
import { ExternalLink } from '@/components/external-link';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Fonts } from '@/constants/theme';

export default function TabTwoScreen() {
  const handleContactPress = () => {
    const url = 'mailto:hello@example.com?subject=Contact%20from%20Portfolio';
    Linking.openURL(url).catch(() => Alert.alert('Unable to open mail client'));
  };
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#fffafa', dark: '#010b0b' }}
      headerImage={
              <Image
                source={require('@/assets/images/1.webp')}
                style={styles.reactLogo}
              />
            }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText
          type="title"
          style={{
            fontFamily: Fonts.rounded,
          }}>
          Explore
        </ThemedText>
      </ThemedView>
      //cards
      <ThemedView style={styles.cardGrid}>
        <ThemedView lightColor="#ffffff" darkColor="#2B2B2B" style={styles.card}>
          <ThemedText type="subtitle">Project</ThemedText>
          <ThemedText>{`• C++ basic social media\n• DXN supplement ordering system\n`}</ThemedText>
        </ThemedView>

<ThemedText type="subtitle" >Design Experience</ThemedText>
       
       <ThemedView lightColor="#fcfffe" darkColor="#4b2dcf" style={styles.card}>
        <ThemedText type="subtitle" >•Project Development</ThemedText>
        <ThemedView style={styles.smallCardGrid}>
          <ThemedView lightColor="#F0F0F0" darkColor="#5e1dcf" style={styles.smallCard}>
            <ThemedText>Social Media Platform</ThemedText>
          </ThemedView>
          <ThemedView lightColor="#F0F0F0" darkColor="#3B3B3B" style={styles.smallCard}>
            <ThemedText>DXN Food Ordering System</ThemedText>
          </ThemedView>
  </ThemedView>
        </ThemedView>

       <ThemedView lightColor="#FFFFFF" darkColor="#2B2B2B" style={styles.card}>
        <ThemedText type="subtitle" >•Design Roles</ThemedText>
        <ThemedView style={styles.smallCardGrid}>
          <ThemedView lightColor="#F0F0F0" darkColor="#3B3B3B" style={styles.smallCard}>
            <ThemedText>WireFraming</ThemedText>
          </ThemedView>
          <ThemedView lightColor="#F0F0F0" darkColor="#3B3B3B" style={styles.smallCard}>
            <ThemedText>UI Design</ThemedText>
          </ThemedView>
          <ThemedView lightColor="#F0F0F0" darkColor="#3B3B3B" style={styles.smallCard}>
            <ThemedText>Prototyping</ThemedText>
          </ThemedView>
          <ThemedView lightColor="#F0F0F0" darkColor="#3B3B3B" style={styles.smallCard}>
            <ThemedText>UI Analysis</ThemedText>
          </ThemedView>
        </ThemedView>
        </ThemedView>

      </ThemedView>
      <ThemedText>Sevice Offered.</ThemedText>
      <Collapsible title="UI/UX Design">
        <ThemedText>
         Create visually appealing and user-friendly interfaces for websites, mobile apps, and software applications. Conduct user research, create wireframes and prototypes, and collaborate with developers to ensure a seamless user experience.
        </ThemedText>
      
        
      </Collapsible>
      <Collapsible title="UI Analysis">
        <ThemedText>
          Analyze existing user interfaces to identify usability issues and areas for improvement. Provide recommendations for enhancing the user experience, such as improving <ThemedText type="defaultSemiBold">navigation, optimizing layout, and enhancing visual design</ThemedText>.
        </ThemedText>
      </Collapsible>
      <Collapsible title="Images">
        <ThemedText>
          For static images, you can use the <ThemedText type="defaultSemiBold">@2x</ThemedText> and{' '}
          <ThemedText type="defaultSemiBold">@3x</ThemedText> suffixes to provide files for
          different screen densities
        </ThemedText>
        <Image
          source={require('@/assets/images/header.png')}
          style={{ width: 1000, height: 500, resizeMode: 'contain' }}
        />
        <ExternalLink href="https://reactnative.dev/docs/images">
          <ThemedText type="link">Learn more</ThemedText>
        </ExternalLink>
      </Collapsible>
      <Collapsible title="Light and dark mode components">
        <ThemedText>
          This template has light and dark mode support. The{' '}
          <ThemedText type="defaultSemiBold">useColorScheme()</ThemedText> hook lets you inspect
          what the user&apos;s current color scheme is, and so you can adjust UI colors accordingly.
        </ThemedText>
        <ExternalLink href="https://docs.expo.dev/develop/user-interface/color-themes/">
          <ThemedText type="link">Learn more</ThemedText>
        </ExternalLink>
      </Collapsible>
      <Collapsible title="Animations">
        <ThemedText>
          This template includes an example of an animated component. The{' '}
          <ThemedText type="defaultSemiBold">components/HelloWave.tsx</ThemedText> component uses
          the powerful{' '}
          <ThemedText type="defaultSemiBold" style={{ fontFamily: Fonts.mono }}>
            react-native-reanimated
          </ThemedText>{' '}
          library to create a waving hand animation.
        </ThemedText>
        {Platform.select({
          ios: (
            <ThemedText>
              The <ThemedText type="defaultSemiBold">components/ParallaxScrollView.tsx</ThemedText>{' '}
              component provides a parallax effect for the header image.
            </ThemedText>
          ),
        })}
      </Collapsible>
       <Collapsible title="Wire Framing">
        <ThemedText>
          Wireframing is the process of creating a visual blueprint or skeletal framework for a website, application, or user interface. It serves as a low-fidelity representation of the layout and structure of a design, allowing designers and stakeholders to focus on the overall organization and functionality without getting distracted by visual details.
        </ThemedText>
        <ExternalLink href="https://www.experienceux.co.uk/faqs/what-is-wireframing/">
          <ThemedText type="link">Learn more</ThemedText>
        </ExternalLink>
      </Collapsible>

      <ThemedView style={styles.contactContainer}>
        <Pressable
          onPress={handleContactPress}
          style={({ pressed }) => [
            styles.contactButton,
            pressed && styles.contactButtonPressed,
          ]}>
          <ThemedText type="subtitle" style={styles.contactButtonText}>
            Contact Me !
          </ThemedText>
        </Pressable>
      </ThemedView>


      
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: '#69c5a0',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
  titleContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  cardGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 16,
    marginBottom: 16,
  },
  card: {
    minWidth: '48%',
    flexGrow: 5,
    padding: 16,
    borderRadius: 16,
    shadowColor: '#001e07',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },

reactLogo: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  smallCardGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop:8,
    shadowColor: '#000000',
  },
  smallCard: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    alignItems: 'center',
    shadowColor: '#000000',
  },
  contactContainer: {
    marginTop: 20,
    alignItems: 'center',
    marginBottom: 40,
  },
  contactButton: {
    backgroundColor: '#0c9b75',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 24,
  },
  contactButtonPressed: {
    opacity: 0.8,
  },
  contactButtonText: {
    color: '#ffffff',
    textAlign: 'center',
  },
});
