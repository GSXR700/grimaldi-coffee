"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Skeleton from "react-loading-skeleton";
import {
  ALLERGEN_ID_TO_NUMBER,
  CATEGORY_SUBCATEGORIES,
  EU_ALLERGENS,
  MENU_ITEMS,
  type AllergenId,
  type MenuCategoryId,
  type MenuItem,
} from "@/data/menu-data";
import { WINE_REGIONS } from "@/data/wine-list-data";
import { getLocalizedMenuCopy, type MenuSubcategoryId } from "@/i18n";
import { useApp } from "@/components/providers/AppProviders";
import {
  AnimatedIcon,
  type AnimatedIconName,
} from "@/components/icons/AnimatedIcon";
import { SmartImage } from "@/components/ui/SmartImage";
import { cn } from "@/lib/cn";

const MENU_TABS: readonly { id: MenuCategoryId; icon: AnimatedIconName }[] = [
  { id: "lunch", icon: "dish" },
  { id: "dinner", icon: "restaurant" },
  { id: "pizzeria", icon: "pizza" },
  { id: "cocktails", icon: "drink" },
  { id: "wine", icon: "sparkles" },
];

function MenuPhoto({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <SmartImage
      src={src}
      alt={alt}
      borderRadius={20}
      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
      className={cn(
        "rounded-[20px] border border-[var(--cg-outline)]",
        className
      )}
      imageClassName="transition-transform duration-500 group-hover:scale-105"
    />
  );
}

export function MenuShowcase() {
  const { dict, extra, locale, openBooking } = useApp();
  const [activeTab, setActiveTab] = useState<MenuCategoryId>("pizzeria");
  const [activeSub, setActiveSub] = useState<MenuSubcategoryId | "all">("all");
  const [activeRegion, setActiveRegion] = useState<string>("all");
  const [excluded, setExcluded] = useState<AllergenId[]>([]);
  const [items, setItems] = useState<MenuItem[]>(() =>
    MENU_ITEMS.filter((i) => i.category === "pizzeria")
  );
  const [loading, setLoading] = useState(false);
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);

  const subcategories = CATEGORY_SUBCATEGORIES[activeTab];

  // Reset sub-filters when switching top category tab
  const handleSelectTab = (tabId: MenuCategoryId) => {
    setActiveTab(tabId);
    setActiveSub("all");
    setActiveRegion("all");
  };

  useEffect(() => {
    let mounted = true;
    setLoading(true);

    const params = new URLSearchParams({
      category: activeTab,
      locale,
    });
    if (activeSub !== "all") {
      params.set("subcategory", activeSub);
    }
    if (activeTab === "wine" && activeRegion !== "all") {
      params.set("region", activeRegion);
    }
    if (excluded.length > 0) {
      params.set("exclude", excluded.join(","));
    }

    fetch(`/api/menu?${params.toString()}`)
      .then((res) => res.json())
      .then((data: { items?: MenuItem[] }) => {
        if (mounted && Array.isArray(data.items)) {
          setItems(data.items);
        }
      })
      .catch(() => {
        if (mounted) {
          const ex = new Set(excluded);
          setItems(
            MENU_ITEMS.filter((i) => {
              if (i.category !== activeTab) return false;
              if (activeSub !== "all" && i.subcategory !== activeSub)
                return false;
              if (
                activeTab === "wine" &&
                activeRegion !== "all" &&
                i.region !== activeRegion
              )
                return false;
              if (i.allergens.some((a) => ex.has(a))) return false;
              return true;
            }).map((i) => {
              const loc = getLocalizedMenuCopy(locale, i.id);
              return {
                ...i,
                description: loc?.description ?? i.description,
                note: loc?.note ?? i.note,
              };
            })
          );
        }
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [activeTab, activeSub, activeRegion, excluded, locale]);

  // Escape key & scroll lock for Dish Detail Sheet
  useEffect(() => {
    if (!selectedDish) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedDish(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedDish]);

  const toggleAllergen = (id: AllergenId) => {
    setExcluded((prev) =>
      prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]
    );
  };

  const formatPhotoAlt = (dishName: string) =>
    extra.menuVisuals.photoAlt.replace("{dish}", dishName);

  const formatPrice = (item: MenuItem) => {
    if (item.priceDisplay) return item.priceDisplay;
    return `€${item.priceEur.toFixed(0)}`;
  };

  const handleBookFromDish = (dish: MenuItem) => {
    setSelectedDish(null);
    openBooking(dish.category === "cocktails" ? "cocktail_bar" : "sala");
  };

  const chefBanner = useMemo(() => {
    if (activeTab === "dinner") return extra.menu2026.chefKitchenSigned;
    if (activeTab === "pizzeria") return extra.menu2026.chefPizzaSigned;
    return null;
  }, [
    activeTab,
    extra.menu2026.chefKitchenSigned,
    extra.menu2026.chefPizzaSigned,
  ]);

  const showCoperto =
    activeTab === "lunch" || activeTab === "dinner" || activeTab === "pizzeria";

  return (
    <section
      id="menu"
      className="border-y border-[var(--cg-outline)] bg-[var(--cg-surface-low)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--cg-outline)] bg-[var(--cg-surface-elevated)] px-3.5 py-1 text-xs font-medium text-[var(--cg-primary)]">
              <AnimatedIcon name="menuBook" size={14} />
              <span>{dict.menu.label}</span>
            </span>
            <h2 className="mt-4 font-serif-editorial text-3xl sm:text-4xl">
              {dict.menu.title}
            </h2>
            <p className="mt-2.5 text-sm text-[var(--cg-on-surface-muted)] sm:text-base">
              {dict.menu.subtitle}
            </p>
          </div>

          {/* Chef Signature & Coperto Notice Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {chefBanner && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--cg-outline)] bg-[var(--cg-tertiary-container)] px-3.5 py-1.5 text-xs font-medium text-[var(--cg-on-tertiary-container)]">
                <AnimatedIcon name="sparkles" size={13} />
                <span>{chefBanner}</span>
              </span>
            )}
            {showCoperto && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--cg-outline)] bg-[var(--cg-surface-elevated)] px-3.5 py-1.5 text-xs font-medium text-[var(--cg-on-surface-muted)] tabular-nums">
                {extra.menu2026.copertoNotice}
              </span>
            )}
          </div>
        </div>

        {/* Primary Category Tabs */}
        <div
          role="tablist"
          aria-label={dict.menu.title}
          className="no-scrollbar mt-8 flex gap-2 overflow-x-auto pb-2"
        >
          {MENU_TABS.map((tab) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={selected}
                onClick={() => handleSelectTab(tab.id)}
                className={cn(
                  "relative inline-flex shrink-0 items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition-colors",
                  selected
                    ? "border-[var(--cg-primary)] bg-[var(--cg-primary)] text-[var(--cg-on-primary)]"
                    : "border-[var(--cg-outline)] bg-[var(--cg-surface-elevated)] text-[var(--cg-on-surface)] hover:bg-[var(--cg-surface-container)]"
                )}
              >
                <AnimatedIcon name={tab.icon} size={16} active={selected} />
                <span>{dict.menu.tabs[tab.id]}</span>
              </button>
            );
          })}
        </div>

        {/* Sub-category Filter Chips */}
        <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto pb-2">
          <button
            type="button"
            onClick={() => setActiveSub("all")}
            className={cn(
              "shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
              activeSub === "all"
                ? "border-[var(--cg-secondary)] bg-[var(--cg-secondary)] text-[var(--cg-on-secondary)]"
                : "border-[var(--cg-outline)] bg-[var(--cg-surface-elevated)] text-[var(--cg-on-surface-muted)] hover:bg-[var(--cg-surface-container)]"
            )}
          >
            {extra.menu2026.allSubcategories}
          </button>
          {subcategories.map((sub) => {
            const isActive = activeSub === sub;
            return (
              <button
                key={sub}
                type="button"
                onClick={() => setActiveSub(sub)}
                className={cn(
                  "shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                  isActive
                    ? "border-[var(--cg-secondary)] bg-[var(--cg-secondary)] text-[var(--cg-on-secondary)]"
                    : "border-[var(--cg-outline)] bg-[var(--cg-surface-elevated)] text-[var(--cg-on-surface-muted)] hover:bg-[var(--cg-surface-container)]"
                )}
              >
                {extra.menu2026.subcategories[sub]}
              </button>
            );
          })}
        </div>

        {/* Wine Cellar Region Filter Chips (Wine tab only) */}
        {activeTab === "wine" && (
          <div className="no-scrollbar mt-2 flex items-center gap-1.5 overflow-x-auto pb-2">
            <span className="shrink-0 pr-1 text-[11px] font-medium text-[var(--cg-on-surface-muted)]">
              {extra.menu2026.regionLabel}:
            </span>
            <button
              type="button"
              onClick={() => setActiveRegion("all")}
              className={cn(
                "shrink-0 rounded-full border px-3 py-1 text-[11px] font-medium transition-colors",
                activeRegion === "all"
                  ? "border-[var(--cg-primary)] bg-[var(--cg-primary-container)] text-[var(--cg-on-primary-container)]"
                  : "border-[var(--cg-outline)] bg-[var(--cg-surface-elevated)] text-[var(--cg-on-surface-muted)] hover:bg-[var(--cg-surface-container)]"
              )}
            >
              {extra.menu2026.allRegions}
            </button>
            {WINE_REGIONS.map((reg) => {
              const isSelected = activeRegion === reg;
              return (
                <button
                  key={reg}
                  type="button"
                  onClick={() => setActiveRegion(reg)}
                  className={cn(
                    "shrink-0 rounded-full border px-3 py-1 text-[11px] font-medium transition-colors",
                    isSelected
                      ? "border-[var(--cg-primary)] bg-[var(--cg-primary-container)] text-[var(--cg-on-primary-container)]"
                      : "border-[var(--cg-outline)] bg-[var(--cg-surface-elevated)] text-[var(--cg-on-surface-muted)] hover:bg-[var(--cg-surface-container)]"
                  )}
                >
                  {reg}
                </button>
              );
            })}
          </div>
        )}

        {/* Adaptive Split View: Tablet/Desktop Sticky Allergen Sidebar + Menu Grid */}
        <div className="mt-6 grid gap-8 md:grid-cols-12">
          {/* Allergen Filter Sidebar */}
          <aside className="md:col-span-4 lg:col-span-4">
            <div className="sticky top-24 rounded-[24px] border border-[var(--cg-outline)] bg-[var(--cg-surface-elevated)] p-5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <AnimatedIcon
                    name="filter"
                    size={17}
                    className="text-[var(--cg-primary)]"
                  />
                  <h3 className="text-sm font-medium">
                    {dict.menu.allergenTitle}
                  </h3>
                </div>
                {excluded.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setExcluded([])}
                    className="text-xs font-medium text-[var(--cg-primary)] underline underline-offset-2"
                  >
                    {dict.menu.allergenReset}
                  </button>
                )}
              </div>

              <p className="mt-1.5 text-xs text-[var(--cg-on-surface-muted)]">
                {dict.menu.allergenHint}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {EU_ALLERGENS.map((allergen) => {
                  const isExcluded = excluded.includes(allergen);
                  const num = ALLERGEN_ID_TO_NUMBER[allergen];
                  return (
                    <motion.button
                      key={allergen}
                      type="button"
                      whileTap={{ scale: 0.94 }}
                      onClick={() => toggleAllergen(allergen)}
                      aria-pressed={isExcluded}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-xs font-medium transition-colors",
                        isExcluded
                          ? "border-[var(--cg-primary)] bg-[var(--cg-primary-container)] text-[var(--cg-on-primary-container)] line-through"
                          : "border-[var(--cg-outline)] bg-[var(--cg-surface-low)] text-[var(--cg-on-surface)] hover:bg-[var(--cg-surface-container)]"
                      )}
                    >
                      {isExcluded ? (
                        <AnimatedIcon name="close" size={12} />
                      ) : (
                        <span className="text-[10px] font-semibold text-[var(--cg-primary)] tabular-nums">
                          {num}
                        </span>
                      )}
                      <span>{dict.menu.allergens[allergen]}</span>
                    </motion.button>
                  );
                })}
              </div>

              {excluded.length > 0 && (
                <p className="mt-4 text-xs font-medium text-[var(--cg-secondary)] tabular-nums">
                  {excluded.length} {dict.menu.allergenExcludedCount}
                </p>
              )}
            </div>
          </aside>

          {/* Dish / Cellar List */}
          <div className="md:col-span-8 lg:col-span-8">
            {loading ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
                {Array.from({ length: 4 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="flex gap-3.5 rounded-[24px] border border-[var(--cg-outline)] bg-[var(--cg-surface-elevated)] p-4 sm:flex-col sm:gap-3"
                  >
                    <div className="h-24 w-24 shrink-0 sm:aspect-[4/3] sm:h-auto sm:w-full">
                      <Skeleton height="100%" width="100%" borderRadius={20} />
                    </div>
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <Skeleton width="65%" height={18} />
                        <Skeleton width={40} height={18} />
                      </div>
                      <Skeleton count={2} height={13} />
                    </div>
                  </div>
                ))}
              </div>
            ) : items.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-[24px] border border-[var(--cg-outline)] bg-[var(--cg-surface-elevated)] p-12 text-center">
                <AnimatedIcon
                  name="alert"
                  size={28}
                  className="text-[var(--cg-on-surface-muted)]"
                />
                <p className="mt-3 text-sm text-[var(--cg-on-surface-muted)]">
                  {dict.menu.emptyState}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setExcluded([]);
                    setActiveSub("all");
                    setActiveRegion("all");
                  }}
                  className="mt-4 rounded-full bg-[var(--cg-primary)] px-5 py-2 text-xs font-medium text-[var(--cg-on-primary)]"
                >
                  {dict.menu.allergenReset}
                </button>
              </div>
            ) : activeTab === "wine" ? (
              /* Wine Cellar Editorial Grid */
              <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-2">
                {items.map((wine) => (
                  <motion.button
                    key={wine.id}
                    type="button"
                    initial={false}
                    animate={{ opacity: 1 }}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.99 }}
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    onClick={() => setSelectedDish(wine)}
                    aria-label={`${extra.menuVisuals.viewDishDetails}: ${wine.name}`}
                    className="group flex w-full min-w-0 flex-col justify-between rounded-[22px] border border-[var(--cg-outline)] bg-[var(--cg-surface-elevated)] p-4 text-left transition-shadow hover:border-[var(--cg-outline-strong)] hover:shadow-[var(--cg-shadow-soft)]"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            {wine.wineStyle && (
                              <span className="rounded-full bg-[var(--cg-surface-low)] px-2 py-0.5 text-[10px] font-medium text-[var(--cg-on-surface-muted)]">
                                {wine.wineStyle}
                              </span>
                            )}
                            {wine.region && (
                              <span className="rounded-full bg-[var(--cg-secondary-container)] px-2 py-0.5 text-[10px] font-medium text-[var(--cg-on-secondary-container)]">
                                {wine.region}
                              </span>
                            )}
                            {wine.signature && (
                              <span className="inline-flex items-center gap-0.5 rounded-full bg-[var(--cg-tertiary-container)] px-2 py-0.5 text-[10px] font-medium text-[var(--cg-on-tertiary-container)]">
                                <AnimatedIcon name="sparkles" size={10} />
                                {dict.menu.signatureBadge}
                              </span>
                            )}
                          </div>
                          <h3 className="mt-2 font-serif-editorial text-base leading-snug text-[var(--cg-on-surface)] sm:text-lg">
                            {wine.name}
                          </h3>
                          {wine.producer && (
                            <p className="mt-0.5 text-xs font-medium text-[var(--cg-primary)]">
                              {wine.producer}
                            </p>
                          )}
                        </div>

                        <div className="shrink-0 text-right tabular-nums">
                          <p className="text-base font-semibold text-[var(--cg-primary)]">
                            €{wine.priceEur.toFixed(0)}
                          </p>
                          {wine.bottleSize && (
                            <p className="text-[10px] text-[var(--cg-on-surface-muted)]">
                              {wine.bottleSize}
                            </p>
                          )}
                          {wine.priceGlassEur && (
                            <p className="mt-0.5 text-[11px] font-medium text-[var(--cg-tertiary)]">
                              {extra.menu2026.perGlassLabel} €{wine.priceGlassEur}
                            </p>
                          )}
                        </div>
                      </div>

                      {wine.grape && (
                        <p className="mt-2 text-xs text-[var(--cg-on-surface-muted)]">
                          <span className="font-medium text-[var(--cg-on-surface)]">
                            {extra.menu2026.grapeLabel}:
                          </span>{" "}
                          {wine.grape}
                        </p>
                      )}
                      {wine.tastingProfile && (
                        <p className="mt-1 text-xs italic text-[var(--cg-on-surface-muted)]">
                          {wine.tastingProfile}
                        </p>
                      )}
                    </div>
                  </motion.button>
                ))}
              </div>
            ) : (
              /* Food, Pizza & Cocktail Photo Grid */
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
                {items.map((item) => (
                  <motion.button
                    key={item.id}
                    type="button"
                    initial={false}
                    animate={{ opacity: 1 }}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.985 }}
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    onClick={() => setSelectedDish(item)}
                    aria-label={`${extra.menuVisuals.viewDishDetails}: ${item.name}`}
                    className="group flex w-full min-w-0 items-start gap-3.5 rounded-[24px] border border-[var(--cg-outline)] bg-[var(--cg-surface-elevated)] p-3.5 text-left transition-shadow hover:border-[var(--cg-outline-strong)] hover:shadow-[var(--cg-shadow-soft)] sm:flex-col sm:gap-3.5 sm:p-4"
                  >
                    <MenuPhoto
                      src={item.image}
                      alt={formatPhotoAlt(item.name)}
                      className="h-24 w-24 shrink-0 sm:aspect-[4/3] sm:h-auto sm:w-full"
                    />

                    <div className="flex min-w-0 flex-1 flex-col justify-between sm:w-full">
                      <div>
                        <div className="flex items-start justify-between gap-2.5">
                          <h3 className="min-w-0 font-serif-editorial text-base leading-snug text-[var(--cg-on-surface)] sm:text-lg">
                            {item.name}
                          </h3>
                          <span className="shrink-0 font-medium text-[var(--cg-primary)] tabular-nums sm:text-base">
                            {formatPrice(item)}
                          </span>
                        </div>

                        {(item.signature ||
                          item.vegan ||
                          item.vegetarian ||
                          item.alcoholFree ||
                          item.abv) && (
                          <div className="mt-1.5 flex flex-wrap gap-1.5">
                            {item.signature && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-[var(--cg-tertiary-container)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--cg-on-tertiary-container)]">
                                <AnimatedIcon name="sparkles" size={11} />
                                {dict.menu.signatureBadge}
                              </span>
                            )}
                            {item.vegan ? (
                              <span className="inline-flex items-center gap-1 rounded-full bg-[var(--cg-secondary-container)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--cg-on-secondary-container)]">
                                <AnimatedIcon name="leaf" size={11} />
                                {extra.menu2026.veganBadge}
                              </span>
                            ) : item.vegetarian ? (
                              <span className="inline-flex items-center gap-1 rounded-full bg-[var(--cg-secondary-container)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--cg-on-secondary-container)]">
                                <AnimatedIcon name="leaf" size={11} />
                                {dict.menu.vegetarianBadge}
                              </span>
                            ) : null}
                            {item.alcoholFree && (
                              <span className="rounded-full bg-[var(--cg-primary-container)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--cg-on-primary-container)]">
                                {extra.menu2026.alcoholFreeBadge}
                              </span>
                            )}
                            {item.abv && !item.alcoholFree && (
                              <span className="rounded-full border border-[var(--cg-outline)] bg-[var(--cg-surface-low)] px-2.5 py-0.5 text-[10px] font-medium text-[var(--cg-on-surface-muted)] tabular-nums">
                                ABV {item.abv}
                              </span>
                            )}
                          </div>
                        )}

                        {item.tastingProfile && (
                          <p className="mt-1.5 text-[11px] font-medium tracking-wide text-[var(--cg-primary)] uppercase">
                            {item.tastingProfile}
                          </p>
                        )}

                        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[var(--cg-on-surface-muted)] sm:text-sm">
                          {item.description}
                        </p>

                        {item.extras && item.extras.length > 0 && (
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {item.extras.map((ex) => (
                              <span
                                key={ex}
                                className="rounded-full bg-[var(--cg-tertiary-container)] px-2.5 py-0.5 text-[10px] font-medium text-[var(--cg-on-tertiary-container)] tabular-nums"
                              >
                                {ex}
                              </span>
                            ))}
                          </div>
                        )}

                        {item.lactoseFreeAvailable && (
                          <p className="mt-1.5 text-[11px] font-medium text-[var(--cg-secondary)]">
                            {extra.menu2026.lactoseFreeAvailable}
                          </p>
                        )}
                      </div>

                      {item.allergenNumbers.length > 0 && (
                        <div className="mt-3 flex flex-wrap items-center gap-1">
                          {item.allergenNumbers.map((num) => (
                            <span
                              key={num}
                              title={
                                dict.menu.allergens[
                                  EU_ALLERGENS[num - 1] ?? "gluten"
                                ]
                              }
                              className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full border border-[var(--cg-outline)] bg-[var(--cg-surface-low)] px-1.5 text-[10px] font-semibold text-[var(--cg-on-surface-muted)] tabular-nums"
                            >
                              {num}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.button>
                ))}
              </div>
            )}

            {/* Official Reg. CE 853/2004 Food Safety & EU Allergen Footnote */}
            <div className="mt-6 rounded-2xl border border-[var(--cg-outline)] bg-[var(--cg-surface-elevated)] px-5 py-4 text-xs leading-relaxed text-[var(--cg-on-surface-muted)]">
              <p className="flex items-start gap-2">
                <AnimatedIcon
                  name="info"
                  size={15}
                  className="mt-0.5 shrink-0 text-[var(--cg-primary)]"
                />
                <span>{extra.menu2026.foodSafetyFootnote}</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* M3 Expressive Dish / Wine Detail Bottom Sheet (Mobile) / Centered Dialog (Tablet & Desktop) */}
      <AnimatePresence>
        {selectedDish && (
          <div className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedDish(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="dish-detail-title"
              initial={{ opacity: 0, y: 48, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 48, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 360, damping: 32 }}
              className="safe-bottom relative z-10 max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-t-[28px] border border-[var(--cg-outline)] bg-[var(--cg-surface-elevated)] shadow-[var(--cg-shadow-elevated)] sm:rounded-[28px]"
            >
              <div className="flex justify-center pt-3 pb-1 sm:hidden">
                <span className="h-1 w-10 rounded-full bg-[var(--cg-outline-strong)]" />
              </div>

              <div className="relative p-4 pb-0 sm:p-5 sm:pb-0">
                <MenuPhoto
                  src={selectedDish.image}
                  alt={formatPhotoAlt(selectedDish.name)}
                  className="aspect-[16/10] w-full"
                />

                <button
                  type="button"
                  onClick={() => setSelectedDish(null)}
                  aria-label={extra.menuVisuals.close}
                  className="glass-surface absolute top-7 right-7 z-20 flex h-10 w-10 items-center justify-center rounded-full text-[var(--cg-on-surface)] shadow-md transition-transform hover:scale-105 sm:top-8 sm:right-8"
                >
                  <AnimatedIcon name="close" size={18} />
                </button>
              </div>

              <div className="space-y-5 p-5 sm:p-6">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <h3
                      id="dish-detail-title"
                      className="font-serif-editorial text-2xl leading-tight text-[var(--cg-on-surface)]"
                    >
                      {selectedDish.name}
                    </h3>
                    <div className="shrink-0 text-right tabular-nums">
                      <span className="text-xl font-semibold text-[var(--cg-primary)]">
                        {formatPrice(selectedDish)}
                      </span>
                      {selectedDish.priceGlassEur && (
                        <p className="text-xs font-medium text-[var(--cg-tertiary)]">
                          {extra.menu2026.perGlassLabel} €
                          {selectedDish.priceGlassEur}
                        </p>
                      )}
                    </div>
                  </div>

                  {selectedDish.producer && (
                    <p className="mt-1 text-sm font-medium text-[var(--cg-primary)]">
                      {selectedDish.producer}
                      {selectedDish.region ? ` · ${selectedDish.region}` : ""}
                    </p>
                  )}

                  {selectedDish.tastingProfile && (
                    <p className="mt-2 text-xs font-medium tracking-wide text-[var(--cg-tertiary)] uppercase">
                      {extra.menu2026.tastingProfileLabel}:{" "}
                      {selectedDish.tastingProfile}
                      {selectedDish.abv ? ` · ABV ${selectedDish.abv}` : ""}
                    </p>
                  )}

                  <p className="mt-3 text-sm leading-relaxed text-[var(--cg-on-surface-muted)] sm:text-base">
                    {selectedDish.description}
                  </p>

                  {selectedDish.extras && selectedDish.extras.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {selectedDish.extras.map((ex) => (
                        <span
                          key={ex}
                          className="rounded-full bg-[var(--cg-tertiary-container)] px-3 py-1 text-xs font-medium text-[var(--cg-on-tertiary-container)] tabular-nums"
                        >
                          {ex}
                        </span>
                      ))}
                    </div>
                  )}

                  {selectedDish.lactoseFreeAvailable && (
                    <p className="mt-2.5 text-xs font-medium text-[var(--cg-secondary)]">
                      {extra.menu2026.lactoseFreeAvailable}
                    </p>
                  )}
                </div>

                {/* EU Allergens Breakdown */}
                <div className="rounded-2xl border border-[var(--cg-outline)] bg-[var(--cg-surface-low)] p-4">
                  <p className="text-xs font-medium text-[var(--cg-on-surface-muted)]">
                    {extra.menuVisuals.allergensLabel}
                  </p>
                  {selectedDish.allergens.length > 0 ? (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {selectedDish.allergens.map((al) => (
                        <span
                          key={al}
                          className="inline-flex items-center gap-1 rounded-full border border-[var(--cg-outline)] bg-[var(--cg-surface-elevated)] px-3 py-1 text-xs font-medium text-[var(--cg-on-surface)]"
                        >
                          <span className="text-[10px] font-bold text-[var(--cg-primary)] tabular-nums">
                            {ALLERGEN_ID_TO_NUMBER[al]}
                          </span>
                          <span>{dict.menu.allergens[al]}</span>
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--cg-secondary)]">
                      <AnimatedIcon name="checkCircle" size={14} />
                      <span>{extra.menuVisuals.noAllergens}</span>
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => handleBookFromDish(selectedDish)}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[var(--cg-primary)] px-6 py-3.5 text-sm font-medium text-[var(--cg-on-primary)] transition-colors hover:bg-[var(--cg-primary-hover)]"
                  >
                    <AnimatedIcon name="calendar" size={17} />
                    <span>{extra.menuVisuals.bookTableForDish}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedDish(null)}
                    className="inline-flex items-center justify-center rounded-full border border-[var(--cg-outline-strong)] bg-[var(--cg-surface-low)] px-5 py-3.5 text-sm font-medium text-[var(--cg-on-surface)] hover:bg-[var(--cg-surface-container)]"
                  >
                    {extra.menuVisuals.close}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
