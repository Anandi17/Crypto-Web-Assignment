import axios from 'axios'


const base = import.meta.env.VITE_COINGECKO_BASE || 'https://api.coingecko.com/api/v3'
const apiKey = import.meta.env.VITE_COINGECKO_API_KEY || ''


const client = axios.create({
baseURL: base,
timeout: 10000,
headers: apiKey ? { 'x-cg-pro-api-key': apiKey } : undefined,
})


export type CoinMarket = {
id: string
symbol: string
name: string
image: string
current_price: number
market_cap: number
market_cap_rank: number
total_volume: number
price_change_24h: number | null
price_change_percentage_24h: number | null
}


export const fetchMarkets = async (page = 1, per_page = 50, query?: string) => {
const params: any = {
vs_currency: 'usd',
order: 'market_cap_desc',
per_page,
page,
price_change_percentage: '24h',
sparkline: false,
}
if (query) params.ids = query // we will do client-side search; CoinGecko supports ids param but typically we do client-side filter


const res = await client.get<CoinMarket[]>('/coins/markets', { params })
return res.data
}


export const fetchTrending = async () => {
const res = await client.get('/search/trending')
return res.data
}


export const fetchCoin = async (id: string) => {
const res = await client.get(`/coins/${id}`, { params: { localization: false, tickers: false, market_data: true, community_data: false, developer_data: false, sparkline: false } })
return res.data
}