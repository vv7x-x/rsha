import { Heart, Star } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState } from 'react';

interface ProductCardProps {
  id: number;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  isNew?: boolean;
  onClick?: () => void;
}

export function ProductCard({
  name,
  brand,
  price,
  originalPrice,
  rating,
  reviews,
  image,
  isNew = false,
  onClick,
}: ProductCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="group cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
    >
      <div className="relative bg-luxury-beige rounded-2xl overflow-hidden mb-4 aspect-[3/4]">
        {/* Image */}
        <ImageWithFallback
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {isNew && (
            <span className="bg-luxury-gold text-white px-3 py-1 rounded-full text-xs uppercase tracking-wider">
              New
            </span>
          )}
          {originalPrice && (
            <span className="bg-red-500 text-white px-3 py-1 rounded-full text-xs uppercase tracking-wider">
              Sale
            </span>
          )}
        </div>

        {/* Favorite Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsFavorite(!isFavorite);
          }}
          className={`absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
            isFavorite
              ? 'bg-red-500 text-white'
              : 'bg-white/90 text-luxury-black hover:bg-white'
          }`}
        >
          <Heart
            size={18}
            fill={isFavorite ? 'currentColor' : 'none'}
          />
        </button>

        {/* Quick View Overlay */}
        <div
          className={`absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <button className="bg-white text-luxury-black px-6 py-2 rounded-full text-sm uppercase tracking-wider hover:bg-luxury-gold hover:text-white transition-colors">
            Quick View
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="space-y-2">
        <p className="text-luxury-brown text-sm uppercase tracking-wider">
          {brand}
        </p>
        <h5 className="text-luxury-black line-clamp-1">
          {name}
        </h5>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={14}
                className={i < Math.floor(rating) ? 'fill-luxury-gold text-luxury-gold' : 'text-gray-300'}
              />
            ))}
          </div>
          <span className="text-xs text-luxury-gray">({reviews})</span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-3">
          <span className="text-luxury-black">${price}</span>
          {originalPrice && (
            <span className="text-luxury-gray line-through text-sm">
              ${originalPrice}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
