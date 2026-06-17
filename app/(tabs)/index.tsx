import { Image } from 'expo-image';
import { Platform, StyleSheet } from 'react-native';

import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Link } from 'expo-router';

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/business.jpg')}
          style={styles.reactLogo}
        />
      }>
      <ThemedView style={styles.titleContainer}>
    
      {/* <HelloWave /> */}  
      </ThemedView>
      <ThemedView style={[styles.stepContainer, styles.centered]}> 
        <IconSymbol name="laptopcomputer" size={28} color="#0c9b75" style={styles.jobIcon} />
        <ThemedText type="subtitle">KARL AXEL MULINGBAYAN</ThemedText>
        <ThemedText style={styles.subtitleText}>Software Developer</ThemedText>
      </ThemedView>
      <ThemedView style={[styles.stepContainer, styles.centered]}> 
        <ThemedText style={styles.subtitleText}>
          {`Aspiring software developer with a passion for creating innovative solutions. Proficient in C++ and experienced in developing projects such as a basic social media platform and a DXN supplement ordering system. Skilled in wireframing and project development, with a strong focus on user experience and design. Eager to contribute to dynamic teams and further develop my skills in the field of software development. Additionally, I have a keen interest in exploring new technologies and staying updated with industry trends to continuously enhance my knowledge and expertise.`}
        </ThemedText>
      </ThemedView>

<ThemedView style={[styles.stepContainer, styles.centered]}> 
     <IconSymbol name="lightbulb.fill" size={28} color="#0c9b75" style={styles.jobIcon} />
        <ThemedText type="subtitle">Skills and Tools</ThemedText>
      </ThemedView>

      <ThemedView style={styles.cardGrid}>
              <ThemedView lightColor="#69c5a0" style={styles.card}>
                <ThemedText  type="subtitle">Design Tools</ThemedText>
                <ThemedText>{`• Figma\n• Adobe XD\n•Canva`}</ThemedText>
              </ThemedView>
      
      
      </ThemedView>
  
      <ThemedView style={styles.cardGrid}>
              <ThemedView lightColor="#69c5a0" style={styles.card}>
                <ThemedText  type="subtitle">Core Competencies</ThemedText>
                <ThemedText>{`•Wireframing \n• Prototyping\n• JavaScript\n• UI Design`}</ThemedText>
              </ThemedView>
      
      
      </ThemedView>
<ThemedView style={[styles.stepContainer, styles.centered]}> 
        <IconSymbol name="chevron.left.forwardslash.chevron.right" size={28} color="#0c9b75" style={styles.jobIcon} />
        <ThemedText style={styles.subtitleText}>Technical Background</ThemedText>
      </ThemedView>

       <ThemedView style={[styles.stepContainer, styles.centered]}> 
        <ThemedText style={styles.subtitleText}>
          {`I have a strong foundation in programming, with proficiency in C++ and experience in developing projects such as a basic social media platform and a DXN supplement ordering system. My technical background includes skills in wireframing and project development, with a focus on creating user-friendly interfaces and innovative solutions. I am eager to contribute my technical expertise to dynamic teams and further develop my skills in the field of software development.`}
        </ThemedText>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  centered: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  jobIcon: {
    marginBottom: 4,
  },
  subtitleText: {
    textAlign: 'center',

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
    shadowColor: '#a9a9a9',
    shadowOpacity: 0.9,
    shadowRadius: 19,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  reactLogo: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  headerLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',

    
  },
});

