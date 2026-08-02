import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Star, MapPin, Truck, Package } from 'lucide-react';
import { motion } from 'framer-motion';
import { Product } from '../../types';
import { formatCurrency, cn } from '../../lib/utils';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const [liked, setLiked] = useState(false);
  const [imageError, setImageError] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.35 }}
    >
      <Link to={`/product/${product.id}`} className="block card card-hover group overflow-hidden">
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden rounded-t-2xl bg-slate-100 dark:bg-slate-800">
          {!imageError ? (
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <Package className="w-12 h-12 text-slate-300" />
            </div>
          )}

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Wishlist button */}
          <button
            onClick={e => { e.preventDefault(); setLiked(v => !v); }}
            className="absolute top-3 right-3 w-9 h-9 rounded-full glass flex items-center justify-center hover:scale-110 transition-transform shadow-lg"
          >
            <Heart className={cn('w-4 h-4 transition-colors', liked ? 'fill-red-500 text-red-500' : 'text-white')} />
          </button>

          {/* Category badge */}
          <div className="absolute top-3 left-3">
            <span className="px-2 py-1 bg-black/50 text-white text-xs font-medium rounded-full backdrop-blur-sm">
              {product.category}
            </span>
          </div>

          {/* Delivery badge */}
          {product.deliveryAvailable && (
            <div className="absolute bottom-3 left-3">
              <span className="flex items-center gap-1 px-2 py-1 bg-emerald-500 text-white text-xs font-medium rounded-full">
                <Truck className="w-3 h-3" /> Delivery
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="font-semibold text-slate-900 dark:text-white line-clamp-1 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
            {product.name}
          </h3>

          <div className="flex items-center gap-1.5 mt-1.5 text-sm text-slate-500 dark:text-slate-400">
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{product.location}</span>
          </div>

          <div className="flex items-center justify-between mt-3">
            <div>
              <span className="font-bold text-xl text-slate-900 dark:text-white">{formatCurrency(product.rentalPrice)}</span>
              <span className="text-sm text-slate-500 dark:text-slate-400">/{product.rentalPeriod}</span>
            </div>
            <div className="flex items-center gap-1 bg-amber-50 dark:bg-amber-950/50 px-2 py-1 rounded-lg">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span className="text-sm font-semibold text-amber-700 dark:text-amber-300">{product.rating}</span>
              <span className="text-xs text-slate-500">({product.reviewCount})</span>
            </div>
          </div>

          {/* Lender info */}
          {product.lender && (
            <div className="flex items-center gap-2 mt-3 pt-3 border-t border-slate-100 dark:border-slate-800">
              <img
                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${product.lender.name}`}
                alt={product.lender.name}
                className="w-6 h-6 rounded-full bg-emerald-100"
              />
              <span className="text-xs text-slate-500">by <span className="text-slate-700 dark:text-slate-300 font-medium">{product.lender.name}</span></span>
              <span className="ml-auto text-xs text-slate-400">+₹{(product.securityDeposit / 1000).toFixed(0)}k deposit</span>
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  );
}
