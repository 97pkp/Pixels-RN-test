import { Image } from "expo-image";
import {
    Pressable,
    StyleSheet
} from "react-native";
import { getImageSize } from "../utils/common";

interface ImageInterface {
    webformatURL: string,
    imageHeight: number,
    imageWidth: number
}

export default function ImageCard({ image, index, columns, router }: { image: ImageInterface, index: number, columns: number, router: any }) {
    const getImageHeight = () => {
        let { imageHeight: height, imageWidth: width } = image
        return { height: getImageSize(height, width) }
    }

    const isLastInRow = () => {
        return (index + 1) % columns === 0
    }

    return (
        <Pressable onPress={() => {
            console.log(router);
            
            router.push({ pathname: '/home/image', params: { ...image } })
        }} style={[styles.imageWrapper, !isLastInRow() && styles.spacing]}>
            <Image style={[styles.image, getImageHeight()]} source={{ uri: image.webformatURL }} transition={100}></Image>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    image: {
        height: 300,
        width: "100%",
        backgroundColor: '#eee',
    },
    imageWrapper: {
        borderColor: 'red',
        borderRadius: 10,
        overflow: 'hidden',
        borderCurve: "continuous",
        marginBottom: 10
    },
    spacing: {
        marginRight: 10
    }
});
