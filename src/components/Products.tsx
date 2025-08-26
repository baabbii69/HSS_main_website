import React from "react";
import {
  GraduationCap,
  Video,
  CreditCard,
  Archive,
  LayoutDashboard,
} from "lucide-react";
import { products } from "../data";

// Icon mapping for dynamic icon rendering
const iconMap: { [key: string]: React.ComponentType<any> } = {
  "graduation-cap": GraduationCap,
  video: Video,
  "credit-card": CreditCard,
  archive: Archive,
  "layout-dashboard": LayoutDashboard,
};

const Products: React.FC = () => {
  return (
    <section id="products" className="relative z-10 pt-10 pb-16 sm:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
            Products
          </h2>
        </div>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => {
            const IconComponent = iconMap[product.icon];
            return (
              <div
                key={product.id}
                className="rounded-2xl border border-white/10 bg-white/5 p-6"
              >
                <div className="flex items-center gap-3">
                  {IconComponent && (
                    <IconComponent
                      className={`w-5 h-5 ${product.color}`}
                      strokeWidth={1.5}
                    />
                  )}
                  <h3 className="text-lg font-semibold tracking-tight">
                    {product.title}
                  </h3>
                </div>
                <p className="text-sm text-zinc-400 mt-2">
                  {product.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Products;
