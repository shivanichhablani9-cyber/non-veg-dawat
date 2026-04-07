import { Badge } from "@/components/ui/badge";
import { motion } from "motion/react";
import { useState } from "react";
import { menuSections } from "../data/menuData";
import type { MenuCategory, MenuItem } from "../types/menu";

const categoryLabels: Record<MenuCategory, { emoji: string; label: string }> = {
  chicken: { emoji: "🍗", label: "Chicken" },
  fish: { emoji: "🐟", label: "Fish" },
  egg: { emoji: "🥚", label: "Egg" },
  mutton: { emoji: "🍖", label: "Mutton & Specialty" },
  roti: { emoji: "🍞", label: "Breads" },
};

function MenuCard({ item, index }: { item: MenuItem; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="group relative bg-card border border-border hover:border-gold/40 transition-smooth p-5 flex flex-col gap-3"
      data-ocid={`menu-card-${item.id}`}
    >
      {/* Gold left accent on hover */}
      <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gold scale-y-0 group-hover:scale-y-100 origin-top transition-transform duration-300" />

      {/* Header row */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-col gap-1 min-w-0">
          <h3 className="font-display text-base text-foreground leading-snug group-hover:text-gold transition-smooth truncate">
            {item.name}
          </h3>
          {item.isSignature && (
            <Badge
              variant="outline"
              className="w-fit text-[10px] tracking-widest uppercase border-gold/40 text-gold/80 px-2 py-0"
            >
              Signature
            </Badge>
          )}
        </div>
        <span className="price-tag text-lg shrink-0">₹{item.price}</span>
      </div>

      {/* Description */}
      <p className="font-body text-xs text-muted-foreground leading-relaxed line-clamp-2">
        {item.description}
      </p>

      {/* Divider */}
      <div className="ornament-line opacity-30 group-hover:opacity-60 transition-smooth" />

      {/* Order link */}
      <a
        href="https://swiggy.com"
        target="_blank"
        rel="noopener noreferrer"
        data-ocid={`order-btn-${item.id}`}
        className="font-body text-[11px] tracking-[0.25em] uppercase text-muted-foreground hover:text-gold transition-smooth flex items-center gap-2 w-fit"
      >
        <span>Order Now</span>
        <span className="text-gold opacity-0 group-hover:opacity-100 transition-smooth">
          →
        </span>
      </a>
    </motion.div>
  );
}

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory | "all">(
    "all",
  );

  const filteredSections =
    activeCategory === "all"
      ? menuSections
      : menuSections.filter((s) => s.id === activeCategory);

  return (
    <section
      id="menu"
      className="py-24 bg-muted/20 relative overflow-hidden"
      data-ocid="menu-section"
    >
      {/* Background texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 30%, oklch(0.42 0.18 32 / 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 70%, oklch(0.68 0.2 73 / 0.05) 0%, transparent 40%)",
        }}
      />

      <div className="container mx-auto px-6 relative">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center gap-4 mb-4"
          >
            <div className="h-px w-16 bg-gold/50" />
            <span className="font-body text-xs tracking-[0.35em] uppercase text-gold/70">
              Our Offerings
            </span>
            <div className="h-px w-16 bg-gold/50" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="section-title"
          >
            Royal Menu
          </motion.h2>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="ornament-line w-48 mx-auto mt-4"
          />

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="font-body text-sm text-muted-foreground mt-6 max-w-md mx-auto leading-relaxed"
          >
            Every dish is crafted with premium ingredients and authentic spice
            blends, honoring the rich culinary heritage of royal Indian
            kitchens.
          </motion.p>
        </div>

        {/* Category Filter */}
        <div
          className="flex flex-wrap justify-center gap-3 mb-12"
          data-ocid="menu-filter"
        >
          <button
            type="button"
            onClick={() => setActiveCategory("all")}
            data-ocid="filter-all"
            className={`font-body text-xs tracking-[0.2em] uppercase px-5 py-2 border transition-smooth ${
              activeCategory === "all"
                ? "border-gold text-gold bg-gold/10 glow-gold-sm"
                : "border-border text-muted-foreground hover:border-gold/50 hover:text-gold/80"
            }`}
          >
            All Items
          </button>
          {menuSections.map((section) => (
            <button
              key={section.id}
              type="button"
              onClick={() => setActiveCategory(section.id)}
              data-ocid={`filter-${section.id}`}
              className={`font-body text-xs tracking-[0.2em] uppercase px-5 py-2 border transition-smooth ${
                activeCategory === section.id
                  ? "border-gold text-gold bg-gold/10 glow-gold-sm"
                  : "border-border text-muted-foreground hover:border-gold/50 hover:text-gold/80"
              }`}
            >
              {categoryLabels[section.id].emoji}{" "}
              {categoryLabels[section.id].label}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="space-y-14">
          {filteredSections.map((section) => (
            <div key={section.id}>
              {/* Category title */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="flex items-center gap-4 mb-8"
              >
                <span className="text-2xl">{section.emoji}</span>
                <h3 className="font-display text-xl tracking-wider text-foreground">
                  {section.label}
                </h3>
                <div className="flex-1 h-px bg-border" />
              </motion.div>

              {/* Items grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {section.items.map((item, idx) => (
                  <MenuCard key={item.id} item={item} index={idx} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Order CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mt-20 pt-12 border-t border-border"
        >
          <p className="font-body text-sm text-muted-foreground tracking-widest uppercase mb-6">
            Ready to Experience the Royal Feast?
          </p>
          <a
            href="https://swiggy.com"
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="menu-order-cta"
            className="group relative inline-flex items-center gap-3 border border-gold text-gold text-sm tracking-[0.25em] uppercase px-10 py-4 overflow-hidden transition-smooth hover:glow-gold"
          >
            <span className="absolute inset-0 bg-gold scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 ease-out" />
            <span className="relative z-10 transition-smooth group-hover:text-accent-foreground">
              📦 Order on Swiggy
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
