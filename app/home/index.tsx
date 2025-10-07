import { Feather, FontAwesome6, Ionicons } from '@expo/vector-icons';
// @ts-ignore
import { useRouter } from "expo-router";
// @ts-ignore
import { debounce } from "lodash";
import { useCallback, useEffect, useRef, useState } from "react";
import {
    ActivityIndicator,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { apiCall } from "../../api/index";
import Categorier from "../../components/Categorier";
import FiltersModal from "../../components/FiltersModal";
import ImageGrid from "../../components/ImageGrid";

let page: number = 1

interface FiltersInterface {
    [key: string]: any
}

export default function Home() {
    const { top } = useSafeAreaInsets()
    const paddingTop = top > 0 ? top + 10 : 30
    const [searchValue, setSearchValue] = useState('');
    const inputRef = useRef<TextInput>(null);
    const [activeCategory, setActiveCategory] = useState<string>('');
    const [images, setImages] = useState<any[]>([]);
    const modalRef = useRef<any>(null)
    const [filters, setFilters] = useState<FiltersInterface | null>(null)
    const scrollRef = useRef<any>(null)
    const [isEndReached, setIsEndReached] = useState(false)
    const router = useRouter()

    const handleChangeCategory = (item: string) => {
        setActiveCategory(item);
        clearSearch()
        setImages([])
        page = 1
        let params: any = { page, ...filters }
        if (item) params.category = item
        fetchImages({ params, append: false });
    };

    useEffect(() => {
        fetchImages({ params: { page: 1 } });
    }, []);

    const fetchImages = async ({ params = { page: 1 }, append = false }: { params: any, append?: boolean }) => {
        console.log('request params:', params);
        
        let res = await apiCall(params);
        if (res?.success && res?.data?.hits?.length > 0) {
            if (append) {
                setImages([...images, ...res.data.hits]);
            } else {
                setImages([...res.data.hits]);
            }
        }
    };

    const handleSearch = (value: string) => {
        setActiveCategory('');
        setSearchValue(value)
        if (value.length > 2) {
            page = 1
            setImages([])
            fetchImages({ params: { page, q: value, ...filters } })
        }
        if (value === "") {
            page = 1
            inputRef?.current?.clear()
            setImages([])
            fetchImages({ params: { page, ...filters } })
        }
    }

    const handleTextDebounce = useCallback(debounce(handleSearch, 400), [])

    const clearSearch = () => {
        setSearchValue("")
        inputRef?.current?.clear()
    }

    const openFiltersModal = () => {
        modalRef?.current?.present()
    }
    const closeFiltersModal = () => {
        modalRef?.current?.close()
    }

    const applyFilters = () => {
        if (filters) {
            page = 1
            setImages([])
            let params: any = {
                page,
                ...filters
            }
            if (activeCategory) params.category = activeCategory
            if (searchValue) params.q = searchValue
            fetchImages({ params, append: false })
        }
        closeFiltersModal()
    }

    const resetFilters = () => {
        if (filters) {
            page = 1
            setFilters(null)
            setImages([])
            let params: any = {
                page
            }
            if (activeCategory) params.category = activeCategory
            if (searchValue) params.q = searchValue
            fetchImages({ params, append: false })
        }
        closeFiltersModal()
    }

    const clearThisFilter = (key: string) => {
        let filterz = {...filters}
        delete filterz[key]
        setFilters({ ...filterz})
        page = 1
        setImages([])
        let params: any = {
            page,
            ...filterz
        }
        if (activeCategory) params.category = activeCategory
        if (searchValue) params.q = searchValue
        fetchImages({ params, append: false })
    }

    const handleScrollUp = () => {
        scrollRef?.current?.scrollTo({ y: 0, animated: true });
    }

    const handleScroll = (event: any) => {
        const contentHeight = event.nativeEvent.contentSize.height
        const scrollViewHeight = event.nativeEvent.layoutMeasurement.height
        const scrollOffset = event.nativeEvent.contentOffset.y
        const bottomPosition = contentHeight - scrollViewHeight

        if(scrollOffset >= bottomPosition - 1) {
            if(!isEndReached) {
                 setIsEndReached(true)
                 ++page
                 let params: any = { page, ...filters }
                 if (activeCategory) params.category = activeCategory
                 if (searchValue) params.q = searchValue
                 fetchImages({ params, append: true })
            }
            
        }else{
            setIsEndReached(false)
        }
    }

    return (
        <View style={[styles.container, { paddingTop }]}>
            {/* header */}
            <View style={styles.header}>
                <Pressable onPress={handleScrollUp}>
                    <Text style={styles.title}>Pixels</Text>
                </Pressable>
                <Pressable onPress={openFiltersModal}>
                    <FontAwesome6 name="bars-staggered" size={24} color="black" />
                </Pressable>
            </View>

            <ScrollView 
                contentContainerStyle={{ gap: 15 }}
                onScroll={handleScroll}
                scrollEventThrottle={5}
                ref={scrollRef}
            >
                {/* search */}
                <View style={styles.searchBar}>
                    <View style={styles.searchIcon}>
                        <Feather name="search" size={24} color="rgba(0,0,0,.4)" />
                    </View>
                    <TextInput ref={inputRef}
                        placeholder="Search for photos..."
                        // value={searchValue}
                        onChangeText={handleTextDebounce}
                        style={styles.searchInput}></TextInput>
                    {
                        searchValue && <Pressable onPress={() => {
                            clearSearch()
                            fetchImages({ params: { page: 1 } });
                        }} style={styles.closeIcon}>
                            <Ionicons name="close" size={24} color="rgba(0,0,0,.4)" />
                        </Pressable>
                    }
                </View>

                {/* categories */}
                <View style={styles.categories}>
                    <Categorier activeCategory={activeCategory} handleChangeCategory={handleChangeCategory} />
                </View>

                {/* filters */}
                {
                    filters && (
                        <View>
                            <ScrollView horizontal={true} showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filters}>
                                {
                                    Object.keys(filters).map((key, index) => {
                                        return (
                                            <View key={index} style={styles.filterItem}>
                                                {
                                                    key === 'colors' ? (
                                                        <View style={{
                                                            height: 20,width: 30,borderRadius: 8,backgroundColor: filters[key]
                                                        }}></View>
                                                    ) : (
                                                        <Text style={styles.filterItemText}>{filters[key]}</Text>
                                                    )
                                                }
                                                <Pressable style={styles.filterItemCloseIcon} onPress={() => clearThisFilter(key)}>
                                                    <Ionicons name="close" size={14} color="rgba(0,0,0,.9)" />
                                                </Pressable>
                                            </View>
                                        )
                                    })
                                }
                            </ScrollView>
                        </View>
                    )
                }

                {/* images masonry grid */}
                <View>
                    {
                        images.length > 0 && <ImageGrid images={images} router={router} />
                    }
                </View>

                {/* loading */}
                <View style={{marginBottom: 70,marginTop: images.length > 0 ? 10 : 70}}>
                    <ActivityIndicator size="large" color="rgba(0,0,0,0.8)" />
                </View>

                {/* filters modal */}
                <View>
                    <FiltersModal
                        modalRef={modalRef}
                        filters={filters}
                        setFilters={setFilters}
                        onClose={closeFiltersModal}
                        onApply={applyFilters}
                        onReset={resetFilters}
                    />
                </View>

            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        paddingHorizontal: 20
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    title: {
        fontSize: 40,
        fontWeight: 'bold',
        color: 'rgba(0,0,0,0.8)',
    },
    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,1)',
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.1)',
        padding: 6,
        paddingLeft: 10,
        borderRadius: 10
    },
    searchIcon: {
        padding: 8,
    },
    searchInput: {
        flex: 1,
        borderRadius: 0,
        fontSize: 18,
        paddingVertical: 10,
    },
    closeIcon: {
        backgroundColor: 'rgba(0,0,0,.1)',
        padding: 8,
        borderRadius: 10
    },
    categories: {},
    filters: {
        paddingHorizontal: 10,
        gap: 10
    },
    filterItem: {
        backgroundColor: '#eee',
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 8,
        padding: 8,
        gap: 8,
        paddingHorizontal: 10
    },
    filterItemText: {
        fontSize: 18
    },
    filterItemCloseIcon: {
        backgroundColor: '#ccc',
        padding: 4,
        borderRadius: 10
    },
});