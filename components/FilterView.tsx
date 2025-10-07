import {
    Pressable,
    StyleSheet,
    Text,
    View
} from "react-native";
import { capitalize } from "../utils/common";


const CommonFilterRow = ({ data, filters, filterName, setFilters }: any) => {
    const onselect = (item: any) => {
        setFilters({ ...filters, [filterName]: item })
    }

    return (
        <View style={styles.flexRowWrap}>
            {
                data && data.map((item: any, index: number) => {
                    let isActive = filters && filters[filterName] === item
                    let backgroundColor = isActive ? "rgba(0,0,0,7)" : "white"
                    let color = isActive ? "white" : "rgba(0,0,0,.7)"
                    return (
                        <Pressable
                            onPress={() => onselect(item)}
                            key={index}
                            style={[styles.outlinedButton, { backgroundColor }]}>
                            <Text style={[styles.outlinedButtonText, { color }]}>{capitalize(item)}</Text>
                        </Pressable>
                    )
                })
            }
        </View>
    )
}

const ColorFilter = ({ data, filters, filterName, setFilters }: any) => {
    const onselect = (item: any) => {
        setFilters({ ...filters, [filterName]: item })
    }

    return (
        <View style={styles.flexRowWrap}>
            {
                data && data.map((item: any, index: number) => {
                    let isActive = filters && filters[filterName] === item
                    let borderColor = isActive ? "rgba(0,0,0,7)" : "white"
                    let color = isActive ? "white" : "rgba(0,0,0,.7)"
                    return (
                        <Pressable
                            onPress={() => onselect(item)}
                            key={index} >
                            <View style={[styles.colorWrapper, { borderColor }]}>
                                <View style={[styles.color, { backgroundColor: item }]}></View>
                            </View>
                        </Pressable>
                    )
                })
            }
        </View>
    )
}

const SectionView = ({ title, content }: { title: string, content: any }) => {
    return (
        <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>{title}</Text>
            <View>
                {content}
            </View>
        </View>
    )
}
const styles = StyleSheet.create({
    sectionContainer: {
        gap: 8
    },
    sectionTitle: {
        fontSize: 24,
        fontWeight: '600',
        color: "rgba(0,0,0,.8)"
    },
    flexRowWrap: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
    },
    outlinedButton: {
        overflow: 'hidden',
        borderRadius: 8,
    },
    outlinedButtonText: {
        padding: 8,
        paddingHorizontal: 14,
        borderWidth: 1,
        borderColor: "rgba(0,0,0,.1)",
        borderRadius: 8,
    },
    colorWrapper: {
        padding: 3,
        borderRadius: 8,
        borderWidth: 2,
        borderCurve: "continuous"
    },
    color: {
        height: 30,
        width: 40,
        borderRadius: 8
    }
})

export { ColorFilter, CommonFilterRow, SectionView };

