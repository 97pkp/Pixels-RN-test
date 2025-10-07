import axios from "axios";
const API_KEY = "52624183-fd8dcf9adc0d4cc630c72abb9";
const apiUrl = `https://pixabay.com/api/?key=${API_KEY}`;

// https://pixabay.com/api/?key=52624183-fd8dcf9adc0d4cc630c72abb9&q=yellow+flowers&image_type=photo
const formatUrl = (params: any) => {
    let url = apiUrl + "&per_page=25&safesearch=true&editors_choice=true";
    if(!params) return url;
    let paramsKeys = Object.keys(params);
    paramsKeys.forEach((key) => {
        let value = key === 'q' ? encodeURIComponent(params[key]) : params[key];
        url += `&${key}=${value}`
    });
    return url;
}

export const apiCall = async (params: any) => {
    try {
        const response = await axios.get(formatUrl(params));
        const {data} = response;
        return {success: true, data};
    }catch (error: any) {
        console.log('got error:', error.message);
        
    }
}