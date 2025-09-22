import React from 'react'
import { CoinMarket } from '../api/coingecko'


type Props = {
coins: CoinMarket[]
onSelect: (c: CoinMarket) => void
}


const formatNumber = (n: number) => {
return Intl.NumberFormat('en-US').format(n)
}


const CoinTable: React.FC<Props> = ({ coins, onSelect }) => {
return (
<div className="overflow-x-auto bg-white rounded shadow">
<table className="min-w-full text-sm">
<thead>
<tr className="text-left border-b">
<th className="p-3">#</th>
<th className="p-3">Coin</th>
<th className="p-3">Price</th>
<th className="p-3">24h</th>
<th className="p-3">Market Cap</th>
<th className="p-3">24h Volume</th>
</tr>
</thead>
<tbody>
{coins.map(c => (
<tr key={c.id} className="hover:bg-slate-50 cursor-pointer" onClick={() => onSelect(c)}>
<td className="p-3">{c.market_cap_rank}</td>
<td className="p-3 flex items-center gap-3">
<img src={c.image} alt={c.name} className="w-6 h-6 rounded" />
<div>
<div className="font-medium">{c.name}</div>
<div className="text-xs text-slate-500 uppercase">{c.symbol}</div>
</div>
</td>
<td className="p-3">${c.current_price.toFixed(2)}</td>
<td className={`p-3 ${c.price_change_percentage_24h && c.price_change_percentage_24h > 0 ? 'text-green-600' : 'text-red-600'}`}>
{c.price_change_24h ? `$${c.price_change_24h.toFixed(2)} ` : '-'}
<span className="ml-1 text-xs">{c.price_change_percentage_24h ? `${c.price_change_percentage_24h.toFixed(2)}%` : ''}</span>
</td>
<td className="p-3">${formatNumber(c.market_cap)}</td>
<td className="p-3">${formatNumber(c.total_volume)}</td>
</tr>
))}
{coins.length === 0 && (
<tr>
<td colSpan={6} className="p-6 text-center text-slate-500">No results</td>
</tr>
)}
</tbody>
</table>
</div>
)
}


export default CoinTable