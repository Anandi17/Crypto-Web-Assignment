import React from 'react'


type Props = { onSearch: (q: string) => void }


const SearchBar: React.FC<Props> = ({ onSearch }) => {
return (
<div className="flex items-center gap-2">
<input
aria-label="Search coins"
onChange={e => onSearch(e.target.value)}
placeholder="Search by name or symbol"
className="px-3 py-2 rounded border border-slate-200 focus:outline-none focus:ring"
/>
</div>
)
}


export default SearchBar