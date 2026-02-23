import { BANNERS } from "@/assets/assets";
import { Product } from "@/assets/constants/types";
import Header from "@/components/Header";
import ProductCard from "@/components/ProductCard";
import { useRouter } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Dimensions, Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const {width} = Dimensions.get("window");

export default function Home() {
    const router = useRouter();
    const [activeBannerIndex, setActiveBannerIndex] = useState(0);
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    return (
        <SafeAreaView className="flex-1" edges={['top']}>
            <Header title="Forever" showMenu showCart showLogo showSearch/>
                <ScrollView className="flex-1 px-4" showsVerticalScrollIndicator={false}>
                    <View className="mb-6">
                        <ScrollView
                        horizontal
                        pagingEnabled
                        showsHorizontalScrollIndicator={false}
                        className="w-full h-48 rounded-xl"
                        scrollEventThrottle={16}
                    >
                        {BANNERS.map((banner, index) => (
                            <View 
                                key={index}
                                className="relative w-full h-48 bg-gray-200 overflow-hidden" style={{ width: width - 32 }}
                            >
                                <Image source={{uri: banner.image}}
                                className="w-full h-full" resizeMode="cover" />
                                <View className="absolute bottom-4 left-4 z-10">
                                    <Text className="text-white text-2xl font-bold">{banner.title}</Text>
                                    <Text className="text-white text-sm font-medium">{banner.subtitle}</Text>
                                    <TouchableOpacity className="mt-2 bg-white px-4 py-2 rounded-full self-start">
                                        <Text className="text-primary font-bold text-xs">Get Now</Text>
                                    </TouchableOpacity>
                                </View>
                                <View className="absolute inset-0 bg-black/40" />
                            </View>
                        ))}
                    </ScrollView>
                    <View className="flex-row justify-center mt-3 gap-2">
                        {BANNERS.map((_, index) => (
                            <View
                                key={index}
                                className={`h-2 rounded-full ${index === activeBannerIndex ? 'w-6 bg-primary' : 'w-2 bg-gray-300'}`}
                            />
                        ))}
                    </View>
                </View>


                {/* Popular Products */}
                <View className="mb-8">
                    <View className="flex-row justify-between items-center mb-4">
                        <Text className="text-xl font-bold text-primary">Popular</Text>
                        <TouchableOpacity onPress={() => router.push("/shop" as any)}>
                            <Text className="text-secondary text-sm">See All</Text>
                        </TouchableOpacity>
                    </View>
                    {loading ? (
                        <ActivityIndicator size="large" />
                    ) : (
                        <View className="flex-row flex-wrap justify-between">
                            {products.slice(0, 4).map((product) => (
                                <ProductCard key={product._id} product={product} />
                            ))}
                        </View>
                    )}
                </View>

            </ScrollView>
        </SafeAreaView>
    )
}