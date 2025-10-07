import { Dimensions } from "react-native"
const { width: deviceWidth, height: deviceHeight } = Dimensions.get('window')

export const wp = (percentage: number) => (deviceWidth * percentage) / 100
export const hp = (percentage: number) => (deviceHeight * percentage) / 100

export const getColumnCount = () => {
    if (deviceWidth >= 1024) {
        return 4
    } else if (deviceWidth >= 768) {
        return 3
    } else {
        return 2
    }
}

export const getImageSize = (height: number, width: number) => {
    if(width>height) {
        return 250
    }else if(width < height) {
        return 300
    }else{
        return 200
    }
}

export const capitalize = (str: string) => {
    return str.replace(/\b\w/g, (l: any) => l.toUpperCase());
}