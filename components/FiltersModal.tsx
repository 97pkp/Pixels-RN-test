import type { BottomSheetBackdropProps } from '@gorhom/bottom-sheet';
import {
    BottomSheetModal,
    BottomSheetView
} from '@gorhom/bottom-sheet';
import { BlurView } from 'expo-blur';
import { useCallback, useMemo } from 'react';
import {
    Pressable,
    StyleSheet,
    Text,
    View
} from "react-native";
import { Extrapolation, interpolate, useAnimatedStyle } from 'react-native-reanimated';
import { data } from '../constants/categories';
import { capitalize } from '../utils/common';
import { ColorFilter, CommonFilterRow, SectionView } from './FilterView';

interface PropsInterface {
    modalRef: any,
    filters: any,
    setFilters: any,
    onClose: any,
    onApply: any,
    onReset: any
}

const sections: Record<string, any> = {
    "order": (props: any) => <CommonFilterRow {...props} />,
    "orientation": (props: any) => <CommonFilterRow {...props} />,
    "type": (props: any) => <CommonFilterRow {...props} />,
    "colors": (props: any) => <ColorFilter {...props} />
}

export default function FiltersModal({ modalRef, filters, setFilters, onClose, onApply, onReset }: PropsInterface) {
    const snapPoints = useMemo(() => ['75%'], [])
    const handleSheetChanges = useCallback((index: number) => {
        if (index === 0) {
            modalRef?.current?.close()
        }
    }, []);

    return (
        <BottomSheetModal
            ref={modalRef}
            index={1}
            snapPoints={snapPoints}
            enablePanDownToClose={true}
            backdropComponent={CustomBackrop}
            onChange={handleSheetChanges}
        >
            <BottomSheetView style={styles.contentContainer}>
                <View style={styles.content}>
                    <Text style={styles.filterText}>Filters</Text>
                    {
                        Object.keys(sections).map((sectionName, index) => {
                            let sectionView = sections[sectionName];
                            let sectionData = data.filters[sectionName]
                            let title = capitalize(sectionName)
                            return (
                                <View key={index}>
                                    <SectionView
                                        title={title}
                                        content={sectionView({
                                            data: sectionData,
                                            filters,
                                            setFilters,
                                            filterName: sectionName
                                        })}>

                                    </SectionView>
                                </View>
                            )
                        })
                    }

                    {/* actions */}
                    <View style={styles.buttons}>
                        <Pressable style={styles.resetButton} onPress={onReset}>
                            <Text style={[styles.buttonText, { color: 'rgba(0,0,0,.7)' }]}>Reset</Text>
                        </Pressable>
                        <Pressable style={styles.applyButton} onPress={onApply}>
                            <Text style={[styles.buttonText, { color: 'white' }]}>Apply</Text>
                        </Pressable>
                    </View>

                </View>
            </BottomSheetView>
        </BottomSheetModal>
    );
}



const CustomBackrop: React.FC<BottomSheetBackdropProps> = ({ animatedIndex, style }) => {
    const containerAnimatedStyle = useAnimatedStyle(() => {
        let opacity = interpolate(
            animatedIndex.value,
            [-1, 0],
            [0, 1],
            Extrapolation.CLAMP
        );
        return {
            opacity
        };
    });

    const containerStyle = [
        StyleSheet.absoluteFill,
        style,
        styles.overlay,
        // containerAnimatedStyle
    ];

    return (
        <View style={containerStyle}>
            <BlurView
                style={StyleSheet.absoluteFill}
                tint='dark'
                intensity={25}
            />
        </View>
    );
};




const styles = StyleSheet.create({
    contentContainer: {
        flex: 1,
        alignItems: 'center',
    },
    overlay: {
        backgroundColor: "rgba(0,0,0,.5)"
    },
    content: {
        flex: 1,
        // width: '100%',
        // height: 700,
        overflow: 'hidden',
        gap: 15,
        paddingVertical: 10,
        paddingHorizontal: 20
    },
    filterText: {
        fontSize: 40,
        fontWeight: '600',
        color: "rgba(0,0,0,.8)",
        marginBottom: 5
    },
    buttons: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 100,
        gap: 10
    },
    resetButton: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,.03)',
        padding: 12,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 8,
        borderWidth: 2,
        borderColor: 'rgba(0,0,0,.1)'
    },
    applyButton: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,.8)',
        padding: 12,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 8
    },
    buttonText: {
        fontSize: 22
    }
});
