import { STOCK_API_KEY, AI_API_KEY } from "./config.js";

async function getStockData(stockName) {
    // 1. Define the base URL and endpoint
    const baseUrl = 'https://stock.indianapi.in';
    const endpoint = '/stock';
    
    // 2. Construct the URL with encoded query parameters
    const url = `${baseUrl}${endpoint}?name=${encodeURIComponent(stockName)}`;

    try {
        const response = await fetch(url, {
            headers: {
                'x-api-key': STOCK_API_KEY
            }
        });

        // 3. Handle HTTP errors (4xx or 5xx)
        if (!response.ok) {
            throw new Error(`API Request failed with status: ${response.status}`);
        }

        const data = await response.json();
        
        // 4. Return the structured data
        return data;

    } catch (error) {
        // 5. Log the error for debugging and return null to the caller
        console.error(`Error fetching data for ${stockName}:`, error.message);
        return null;
    }
}

export {getStockData};