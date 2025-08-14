import { apiUrl } from "./constant";


export async function postData(url = '', data = {}, header = {}) {
    try {
        const response = await fetch(apiUrl + url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                ...header
            },
            body: JSON.stringify(data),
        });
 
        const contentType = response.headers.get('content-type');
        const responseData = contentType && contentType.includes('application/json')
            ? await response.json()
            : await response.text();

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}\n${JSON.stringify(responseData)}`);
        }

        return responseData;
    } catch (error) {
        console.error('Error in postData:', error.message);
        throw error;
    }
}
