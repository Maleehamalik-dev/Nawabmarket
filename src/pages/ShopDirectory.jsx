import { useMemo, useState } from 'react'
import shops from '../data/shops'
import ShopCard from '../components/directory/ShopCard'
import SearchBar from '../components/ui/SearchBar'
import CategoryFilter from '../components/ui/CategoryFilter'

const categories = ['All', ...new Set(shops.map((shop) => shop.category))]

function ShopDirectory() {
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredShops = useMemo(() => {
    return shops.filter((shop) => {
      const textMatch = `${shop.name} ${shop.category} ${shop.description}`.toLowerCase().includes(query.toLowerCase())
      const categoryMatch = activeCategory === 'All' || shop.category === activeCategory
      return textMatch && categoryMatch
    })
  }, [query, activeCategory])

  return (
    <div className="mx-auto max-w-7xl px-4 py-28 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4">
        <h1 className="text-4xl font-semibold text-slate-900">Shop Directory</h1>
        <SearchBar value={query} onChange={setQuery} placeholder="Search shops by name or category" />
        <CategoryFilter options={categories} active={activeCategory} onChange={setActiveCategory} />
      </div>

      {filteredShops.length ? (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredShops.map((shop) => (
            <ShopCard key={shop.id} shop={shop} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl bg-slate-50 p-10 text-center text-slate-600">No shops found matching your search.</div>
      )}
    </div>
  )
}

export default ShopDirectory
