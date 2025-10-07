import { Entypo, Octicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import * as FileSystem from 'expo-file-system/legacy';
import * as Sharing from 'expo-sharing';
// import { Directory, File, Paths } from 'expo-file-system';
import { Image } from "expo-image";
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Dimensions,
    Platform,
    Pressable,
    StyleSheet,
    Text,
    View
} from "react-native";
import Toast from 'react-native-toast-message';

const ImageScreen = () => {
    const router = useRouter()
    const item: any = useLocalSearchParams()
    const [status, setStatus] = useState('')
    let uri = item?.webformatURL
    const fileName = item?.previewURL?.split('/').pop()
    const imageUrl = uri
    const filePath = `${FileSystem.documentDirectory}${fileName}`
    console.log('FileSystem:', FileSystem, imageUrl, filePath);
    console.log(uri, fileName);

    const onLoad = () => {
        setStatus('')
    }

    const getSize = () => {
        let { imageHeight: height, imageWidth: width } = item
        const deviceWidth = Dimensions.get('window').width
        const deviceHeight = Dimensions.get('window').height
        const aspectRatio = width / height
        const maxWidth = Platform.OS === 'web' ? deviceWidth * (50 / 100) : deviceWidth * (92 / 100)
        let calculatedHeight = maxWidth / aspectRatio
        let calculatedWidth = maxWidth

        if (aspectRatio < 1) {
            calculatedWidth = calculatedHeight * aspectRatio
        }

        return {
            width: calculatedWidth,
            height: calculatedHeight
        }
    }

    const handleDownloadImage = async () => {
        setStatus('downloading')
        let uri = await downloadFile()
        if (uri) {
            showToast({ message: 'Image downloaded successfully' })
        }

    }

    const showToast = ({ message }: { message: string }) => {
        Toast.show({
            type: 'success',
            text1: message,
            position: 'bottom'
        });
    }

    const taostConfig = {
        success: ({ text1, props, ...rest }: any) => {
            return (
                <View style={styles.toast}>
                    <Text style={styles.toastText}>{text1}</Text>
                </View>
            )
        }
    }

    const handleShareImage = async () => {
        setStatus('sharing')
        let uri = await downloadFile()
        if (uri) {
            console.log('image downloaded at:', uri);
            Sharing.shareAsync(uri)
        }
    }

    const downloadFile = async () => {
        try {
            const { uri } = await FileSystem.downloadAsync(imageUrl, filePath)
            console.log('download at:', uri);
            setStatus('')
            return uri
        } catch (error: any) {
            console.log('got error:', error.message);
            Alert.alert('Image', error.message)
            setStatus('')
            return null
        }
    }

    useEffect(() => {
        setStatus('loading')
    }, [])

    return (
        <BlurView
            style={styles.container}
            tint="dark"
            intensity={60}
        >
            <View style={getSize()}>
                <View style={styles.loading}>
                    {
                        status === 'loading' && <ActivityIndicator size="large" color="white"></ActivityIndicator>
                    }
                </View>

                <Image
                    transition={100}
                    style={[styles.image, getSize()]}
                    source={{ uri: uri }}
                    onLoad={onLoad}
                ></Image>
            </View>
            {/* <Button onPress={() => router.back()} title="Back"></Button> */}

            <View style={styles.buttons}>
                <View>
                    <Pressable style={styles.button} onPress={() => router.back()}>
                        <Octicons name="x" size={24} color="white"></Octicons>
                    </Pressable>
                </View>
                <View>
                    {
                        status === 'downloading' ? (
                            <View style={styles.button} >
                                <ActivityIndicator size="large" color="white"></ActivityIndicator>
                            </View>
                        ) : (
                            <Pressable style={styles.button} onPress={handleDownloadImage}>
                                <Octicons name="download" size={24} color="white"></Octicons>
                            </Pressable>
                        )
                    }
                </View>
                <View>
                    {
                        status === 'sharing' ? (
                            <View style={styles.button} >
                                <ActivityIndicator size="large" color="white"></ActivityIndicator>
                            </View>
                        ) : (
                            <Pressable style={styles.button} onPress={handleShareImage}>
                                <Entypo name="share" size={22} color="white"></Entypo>
                            </Pressable>
                        )

                    }
                </View>
            </View>

            {/* toast */}
            <Toast config={taostConfig} visibilityTime={2500} />

        </BlurView>
    )
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 40,
        backgroundColor: 'rgba(0,0,0,0.5)'
    },
    image: {
        borderRadius: 10,
        borderWidth: 2,
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderColor: 'rgba(255,255,255,0.1)'
    },
    loading: {
        position: 'absolute',
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center'
    },
    buttons: {
        marginTop: 40,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 50
    },
    button: {
        height: 60,
        width: 60,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.2)',
        borderRadius: 20
    },
    toast: {
        padding: 15,
        paddingHorizontal: 30,
        borderRadius: 8,
        backgroundColor: 'rgba(255,255,255,0.15)',
        alignItems: 'center',
        justifyContent: 'center'
    },
    toastText: {
        fontSize: 18,
        fontWeight: '600',
        color: 'white'
    }
})

export default ImageScreen