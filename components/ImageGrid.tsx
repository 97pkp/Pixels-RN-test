import {
    StyleSheet,
    View
} from "react-native";
import MasonryGrid from 'react-native-masonry-grid';
import { getColumnCount } from "../utils/common";
import ImageCard from "./ImageCard";

export default function ImageGrid({ images, router }: { images: unknown[], router: any }) {
    const columns = getColumnCount();

    return (
        <View style={styles.container}>
            <MasonryGrid
                data={images}
                renderItem={({ item, index }) => <ImageCard image={item} index={index} columns={columns} router={router} />}
                columnWrapperStyle={styles.columnWrapper}
                contentContainerStyle={styles.listContainerStyle}
                numColumns={columns}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        minHeight: '3%',
        width: '100%',
    },
    listContainerStyle: {
        paddingHorizontal: 0,
    },
    columnWrapper: {},
});

