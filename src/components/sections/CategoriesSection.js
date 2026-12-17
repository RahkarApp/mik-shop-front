'use client';

/**
 * CategoriesSection — دسته‌بندی‌ها (variant از Config)
 */

import CategoriesRenderer from '@/components/ui/categories/CategoriesRenderer';
import { useCategories } from '@/hooks/useCategories';

export default function CategoriesSection() {
  const { categories, loading, error, retry } = useCategories();

  if (loading) {
    return (
      <div className="category-strip flex w-full gap-3 overflow-hidden px-2 py-2 md:gap-4 md:px-3" role="status" aria-label="در حال دریافت دسته‌بندی‌ها">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-12 min-w-36 shrink-0 animate-pulse rounded-full bg-gray-100 md:min-w-40" />
        ))}
      </div>
    );
  }

  if (error) {
    return <div role="alert" className="p-4 text-sm text-red-600 bg-red-50 rounded-lg"><p>{error}</p><button type="button" onClick={retry} className="underline mt-3">تلاش دوباره</button></div>;
  }

  return (
    <section className="w-full min-w-0 flex flex-col gap-4 md:gap-5">
      <div className="px-2">
        <h2 className="rounded-sm border-r-4 border-primary pr-3 text-xl font-bold text-gray-800 md:text-2xl">دسته‌بندی‌های محبوب</h2>
      </div>
      <CategoriesRenderer categories={categories} />
    </section>
  );
}
