import React, { useEffect, useMemo, useState } from 'react'
import { CoinMarket, fetchMarkets } from '../api/coingecko'


const HighlightTile: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
<div className="bg-white p-4 rounded shadow">
<h4 className="text-sm font-semibold mb-2">{title}</h4>
{children}
</div>
)


const Highlights: React.FC = () => {
const [coins, setCoins] = useState<CoinMarket[]>([])
const [loading, setLoading] = useState(true)


useEffect(() => {
let mounted = true
;(async () => {
try {
const data = await fetchMarkets(1, 100)
if (mounted) setCoins(data)
} catch (e) {
console.error(e)
} finally {
if (mounted) setLoading(false)
}
})()
return () => { mounted = false }
}, [])

const topGainers = useMemo(() => [...coins].sort((a, b) => (b.price_change_percentage_24h ?? 0) - (a.price_change_percentage_24h ?? 0)).slice(0, 5), [coins])
const topLosers = useMemo(() => [...coins].sort((a, b) => (a.price_change_percentage)))