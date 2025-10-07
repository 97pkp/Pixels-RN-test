import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Image,
  Pressable,
  StatusBar, StyleSheet,
  Text,
  View,
} from 'react-native';

export default function HomeScreen() {
  const router = useRouter();
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const fadeIn = () => {
    // Will change fadeAnim value to 1 in 5 seconds
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  };

  const fadeOut = () => {
    // Will change fadeAnim value to 0 in 3 seconds
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 600,
      useNativeDriver: true,
    }).start();
  };


  useEffect(() => {
    fadeIn();
    return () => {
      fadeOut();
    };
  }, []);



  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="transparent" />

      {/* <Pressable onPress={fadeIn} style={{ position: 'absolute', top: 50, width: 200, height: 50, backgroundColor: 'red', zIndex: 1000 }}>
        <Text>显示</Text>
      </Pressable>
      <Pressable onPress={fadeOut} style={{ position: 'absolute', top: 250, width: 200, height: 50, backgroundColor: 'red', zIndex: 1000 }}>
        <Text>隐藏</Text>
      </Pressable> */}

      <Image source={require('../assets/images/xj.jpg')}
        style={styles.bgImg}
        resizeMode="cover"></Image>

      <Animated.View
        style={[{ flex: 1 }, {
          opacity: fadeAnim,
        }]}>
        <LinearGradient
          colors={['rgba(255,255,255,0)', 'rgba(255,255,255,0.5)', 'white', 'white']}
          style={styles.gradient}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 0.8 }}
        ></LinearGradient>
        <View style={styles.contentContainer}>
          <Text style={styles.title}>Pixels</Text>
          <Text style={styles.punchline}>Every Pixel Tells a Story</Text>
          <View>
            <Pressable style={styles.startButton} onPress={() => {
              router.push('home');
            }}>
              <Text style={styles.startText}>Start Explore</Text>
            </Pressable>
          </View>
        </View>



      </Animated.View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  bgImg: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  gradient: {
    width: '100%',
    height: '65%',
    position: 'absolute',
    bottom: 0,
  },
  contentContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 14,
  },
  title: {
    fontSize: 70,
    fontWeight: 'bold',
  },
  punchline: {
    fontSize: 20,
    letterSpacing: 1,
    marginBottom: 10,
    fontWeight: '600',
  },
  startButton: {
    width: 500,
    marginBottom: 50,
    padding: 15,
    paddingHorizontal: 30,
    borderRadius: 20,
    backgroundColor: '#000',
  },
  startText: {
    color: '#fff',
    fontSize: 30,
    fontWeight: 600,
    letterSpacing: 1,
    textAlign: 'center',
  },
});
