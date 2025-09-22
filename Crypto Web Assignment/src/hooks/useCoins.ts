import { useEffect, useMemo, useState } from 'react'
import { fetchMarkets, CoinMarket } from '../api/coingecko'
import { debounce } from '../utils/debounce'


export const useCoins = () => {
const [coins, setCoins] = useState<CoinMarket[]>([])
const [loading, setLoading] = useState(false)
const [error, setError] = useState<string | null>(null)
const [page, setPage] = useState(1)
const [perPage] = useState(50)
const [query, setQuery] = useState('')
const [hasMore, setHasMore] = useState(true)


useEffect(() => {
let cancelled = false
const load = async () => {
setLoading(true)
setError(null)
try {
const data = await fetchMarkets(page, perPage)
if (cancelled) return
setCoins(prev => (page === 1 ? data : [...prev, ...data]))
setHasMore(data.length === perPage)
} catch (e: any) {
console.error('fetchMarkets error', e)
setError(e?.message || 'Failed to load coins')
} finally {
if (!cancelled) setLoading(false)
}
}
load()
return () => { cancelled = true }
}, [page, perPage])


// client-side filtered list
const filtered = useMemo(() => {
if (!query) return coins
const q = query.toLowerCase()
return coins.filter(c => c.name.toLowerCase().includes(q) || c.symbol.toLowerCase().includes(q))
}, [coins, query])


// debounced setting for search
const setQueryDebounced = useMemo(() => debounce((v: string) => setQuery(v), 300), [])


const resetAndSearch = (v: string) => {
setPage(1)
setQueryDebounced(v)
}


return { coins: filtered, rawCoins: coins, loading, error, page, setPage, hasMore, resetAndSearch, setQuery }
}