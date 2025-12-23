import { useState } from 'react';
import { ChevronDown, SlidersHorizontal, X } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { products, Product } from '../data/products';
import { Button } from '../components/Button';

interface ProductListingPageProps {
  onNavigate: (page: string, productId?: number) => void;
}

export function ProductListingPage({ onNavigate }: ProductListingPageProps) {
  const [selectedGender, setSelectedGender] = useState<string[]>([]);
  const [selectedBrand, setSelectedBrand] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 300]);
  const [sortBy, setSortBy] = useState('featured');
  const [showFilters, setShowFilters] = useState(false);

  const brands = Array.from(new Set(products.map(p => p.brand)));
  const categories = Array.from(new Set(products.map(p => p.category)));

  const filteredProducts = products.filter((product) => {
    if (selectedGender.length > 0 && !selectedGender.includes(product.gender)) return false;
    if (selectedBrand.length > 0 && !selectedBrand.includes(product.brand)) return false;
    if (selectedCategory.length > 0 && !selectedCategory.includes(product.category)) return false;
    if (product.price < priceRange[0] || product.price > priceRange[1]) return false;
    return true;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      case 'newest':
        return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      default:
        return 0;
    }
  });

  const toggleFilter = (array: string[], value: string, setter: (arr: string[]) => void) => {
    if (array.includes(value)) {
      setter(array.filter(item => item !== value));
    } else {
      setter([...array, value]);
    }
  };

  const clearAllFilters = () => {
    setSelectedGender([]);
    setSelectedBrand([]);
    setSelectedCategory([]);
    setPriceRange([0, 300]);
  };

  const activeFiltersCount = selectedGender.length + selectedBrand.length + selectedCategory.length;

  return (
    <div className="min-h-screen bg-luxury-gray-light">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="mb-4">Shop Perfumes</h1>
          <p className="text-luxury-gray">
            Discover {sortedProducts.length} exquisite fragrances
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Mobile Filter Toggle */}
          <div className="lg:hidden">
            <Button
              variant="outline"
              fullWidth
              onClick={() => setShowFilters(!showFilters)}
            >
              <SlidersHorizontal size={18} className="mr-2" />
              Filters
              {activeFiltersCount > 0 && (
                <span className="ml-2 bg-luxury-gold text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {activeFiltersCount}
                </span>
              )}
            </Button>
          </div>

          {/* Filters Sidebar */}
          <aside
            className={`lg:w-72 flex-shrink-0 ${
              showFilters ? 'block' : 'hidden'
            } lg:block`}
          >
            <div className="bg-white rounded-2xl p-6 shadow-soft sticky top-24">
              <div className="flex justify-between items-center mb-6">
                <h4>Filters</h4>
                {activeFiltersCount > 0 && (
                  <button
                    onClick={clearAllFilters}
                    className="text-sm text-luxury-gold hover:text-luxury-gold-light"
                  >
                    Clear All
                  </button>
                )}
              </div>

              {/* Gender Filter */}
              <div className="mb-6 pb-6 border-b border-luxury-beige">
                <h6 className="mb-4">Gender</h6>
                <div className="space-y-3">
                  {['women', 'men', 'unisex'].map((gender) => (
                    <label key={gender} className="flex items-center gap-3 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={selectedGender.includes(gender)}
                        onChange={() => toggleFilter(selectedGender, gender, setSelectedGender)}
                        className="w-5 h-5 rounded border-2 border-luxury-gray text-luxury-gold focus:ring-luxury-gold cursor-pointer"
                      />
                      <span className="text-sm capitalize group-hover:text-luxury-gold transition-colors">
                        {gender}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Brand Filter */}
              <div className="mb-6 pb-6 border-b border-luxury-beige">
                <h6 className="mb-4">Brand</h6>
                <div className="space-y-3">
                  {brands.map((brand) => (
                    <label key={brand} className="flex items-center gap-3 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={selectedBrand.includes(brand)}
                        onChange={() => toggleFilter(selectedBrand, brand, setSelectedBrand)}
                        className="w-5 h-5 rounded border-2 border-luxury-gray text-luxury-gold focus:ring-luxury-gold cursor-pointer"
                      />
                      <span className="text-sm group-hover:text-luxury-gold transition-colors">
                        {brand}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Category Filter */}
              <div className="mb-6 pb-6 border-b border-luxury-beige">
                <h6 className="mb-4">Category</h6>
                <div className="space-y-3">
                  {categories.map((category) => (
                    <label key={category} className="flex items-center gap-3 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={selectedCategory.includes(category)}
                        onChange={() => toggleFilter(selectedCategory, category, setSelectedCategory)}
                        className="w-5 h-5 rounded border-2 border-luxury-gray text-luxury-gold focus:ring-luxury-gold cursor-pointer"
                      />
                      <span className="text-sm group-hover:text-luxury-gold transition-colors">
                        {category}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range Filter */}
              <div className="mb-6">
                <h6 className="mb-4">Price Range</h6>
                <div className="space-y-4">
                  <input
                    type="range"
                    min="0"
                    max="300"
                    step="10"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                    className="w-full accent-luxury-gold"
                  />
                  <div className="flex justify-between text-sm text-luxury-gray">
                    <span>${priceRange[0]}</span>
                    <span>${priceRange[1]}</span>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Products Grid */}
          <div className="flex-1">
            {/* Sort Bar */}
            <div className="bg-white rounded-2xl p-4 mb-6 shadow-soft flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <p className="text-sm text-luxury-gray">
                Showing {sortedProducts.length} of {products.length} products
              </p>
              <div className="flex items-center gap-3">
                <span className="text-sm text-luxury-gray">Sort by:</span>
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="appearance-none bg-luxury-beige px-4 py-2 pr-10 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-luxury-gold cursor-pointer"
                  >
                    <option value="featured">Featured</option>
                    <option value="newest">Newest</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                  </select>
                  <ChevronDown
                    size={16}
                    className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-luxury-gray"
                  />
                </div>
              </div>
            </div>

            {/* Products */}
            {sortedProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {sortedProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    {...product}
                    onClick={() => onNavigate('product-details', product.id)}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-2xl p-12 text-center shadow-soft">
                <p className="text-luxury-gray mb-4">No products found matching your filters</p>
                <Button onClick={clearAllFilters}>Clear All Filters</Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
