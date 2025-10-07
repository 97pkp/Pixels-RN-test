import {
    FlatList,
    Pressable,
    StyleSheet,
    Text
} from "react-native";
import { data } from "../constants/categories";


export default function Categorier({ activeCategory, handleChangeCategory }: { activeCategory: string, handleChangeCategory: (item: string) => void }) {
    return (
        <FlatList
            horizontal
            contentContainerStyle={styles.flatlistContainer}
            showsHorizontalScrollIndicator={false}
            data={data.categories}
            keyExtractor={(item) => item}
            renderItem={({ item, index }) => (
                <CategoryItem
                    isActive={activeCategory === item}
                    handleChangeCategory={handleChangeCategory}
                    title={item}
                    index={index}
                />
            )}
        />
    );
}

const CategoryItem = ({ title, index, isActive, handleChangeCategory }: { title: string, index?: number, isActive?: boolean, handleChangeCategory: (item: string) => void }) => {
    const textColor = isActive ? "white" : "rgba(0,0,0,0.8)";
    const backgroundColor = isActive ? "rgba(0,0,0,1)" : "white";

    return (
        <Pressable onPress={() => handleChangeCategory(isActive ? '' : title)} style={[styles.category, { backgroundColor }]}>
            <Text style={[styles.title, { color: textColor }]}>{title}</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    flatlistContainer: {
        gap: 8,
    },
    category: {
        padding: 12,
        paddingHorizontal: 15,
        borderWidth: 1,
        borderColor: "rgba(0,0,0,.1)",
        borderRadius: 8,
    },
    title: {
        fontWeight: 600,
        fontSize: 18,
    },
});