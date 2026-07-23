import { useMemo, useState } from 'react'
import restaurants from '../data/restaurants'
import RestaurantCard from '../components/food/RestaurantCard'
import CategoryFilter from '../components/ui/CategoryFilter'

const cuisineOptions = ['All', ...new Set(restaurants.map((restaurant) => restaurant.cuisine))]

function Food() {
  const [activeCuisine, setActiveCuisine] = useState('All')

  const filteredRestaurants = useMemo(() => {
    return activeCuisine === 'All'
      ? restaurants
      : restaurants.filter((restaurant) => restaurant.cuisine === activeCuisine)
  }, [activeCuisine])

  return (
    <div className="mx-auto max-w-7xl px-4 py-28 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-4xl font-semibold text-slate-900">Food & Dining</h1>
        <p className="mt-3 text-slate-600">Find local dining spots, cafés, and quick bites around the market.</p>
      </div>
      <CategoryFilter options={cuisineOptions} active={activeCuisine} onChange={setActiveCuisine} />

      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filteredRestaurants.map((restaurant) => (
          <RestaurantCard key={restaurant.id} restaurant={restaurant} />
        ))}
      </div>
    </div>
  )
}

export default Food
