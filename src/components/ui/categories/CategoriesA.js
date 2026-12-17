'use client';

/**
 * CategoriesA — نوار افقی دسته‌بندی‌های اصلی
 */

import PreviewLink from '@/components/PreviewLink';

export default function CategoriesA({ categories }) {
  if (!categories?.length) {
    return <p className="text-center text-gray-500 py-8">دسته‌بندی‌ای موجود نیست.</p>;
  }

  return (
    <nav aria-label="دسته‌بندی‌های محبوب" className="w-full min-w-0">
      <ul className="category-strip flex w-full gap-3 overflow-x-auto scroll-smooth snap-x snap-mandatory overscroll-x-contain px-2 py-2 md:gap-4 md:px-3">
        {categories.map(category => (
          <li key={category.id} className="shrink-0 snap-start">
            <PreviewLink
              href={`/category/${encodeURIComponent(category.id)}`}
              className="flex min-h-12 min-w-36 items-center justify-center rounded-full border border-gray-200 bg-white px-5 py-3 text-center text-sm font-medium text-gray-700 shadow-sm transition-[color,background-color,border-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary/5 hover:text-primary hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:min-w-40 md:text-base"
            >
              {category.name}
            </PreviewLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
