"use client";

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Coffee, Utensils, Flame, Fish, Info, Palette } from 'lucide-react';

// --- ESTRUCTURA DE DATOS ---
type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  isAvailable: boolean;
};

type MenuCategory = {
  id: string;
  label: string;
  icon: React.ElementType;
  items: MenuItem[];
};

// --- DEFINICIÓN DE TEMAS ---
type Theme = {
  id: string;
  name: string;
  appBg: string;
  headerBg: string;
  headerText: string;
  navActive: string;
  navInactive: string;
  cardBg: string;
  cardText: string;
  cardDesc: string;
  priceText: string;
  radius: string;
  badgeAgotado: string;
};

const themes: Record<string, Theme> = {
  moderno: {
    id: 'moderno',
    name: 'Moderno (Clásico)',
    appBg: 'bg-gray-50',
    headerBg: 'bg-white shadow-sm',
    headerText: 'text-gray-900',
    navActive: 'bg-blue-600 text-white shadow-md',
    navInactive: 'bg-gray-100 text-gray-600 hover:bg-gray-200',
    cardBg: 'bg-white border border-gray-100',
    cardText: 'text-gray-800',
    cardDesc: 'text-gray-500',
    priceText: 'text-blue-600',
    radius: 'rounded-2xl',
    badgeAgotado: 'bg-red-50 text-red-500',
  },
  fuego: {
    id: 'fuego',
    name: 'Fuego (Taquería/Fast Food)',
    appBg: 'bg-orange-50/50',
    headerBg: 'bg-orange-600 shadow-md',
    headerText: 'text-white',
    navActive: 'bg-orange-950 text-white shadow-lg',
    navInactive: 'bg-orange-500 text-orange-50 hover:bg-orange-400',
    cardBg: 'bg-white shadow-sm',
    cardText: 'text-gray-900',
    cardDesc: 'text-gray-600',
    priceText: 'text-orange-600',
    radius: 'rounded-xl',
    badgeAgotado: 'bg-gray-200 text-gray-600',
  },
  naturaleza: {
    id: 'naturaleza',
    name: 'Naturaleza (Café/Sano)',
    appBg: 'bg-[#f4f1ea]',
    headerBg: 'bg-[#2c4c3b] shadow-md',
    headerText: 'text-[#f4f1ea]',
    navActive: 'bg-[#c5a880] text-white shadow-md',
    navInactive: 'bg-[#3d634f] text-white/80 hover:bg-[#4d7861]',
    cardBg: 'bg-white',
    cardText: 'text-[#2c4c3b]',
    cardDesc: 'text-gray-500',
    priceText: 'text-[#c5a880]',
    radius: 'rounded-[2rem]', // Bordes muy redondeados
    badgeAgotado: 'bg-red-100 text-red-800',
  },
  nocturno: {
    id: 'nocturno',
    name: 'Nocturno (Sushi/Gourmet)',
    appBg: 'bg-zinc-950',
    headerBg: 'bg-zinc-900 border-b border-zinc-800',
    headerText: 'text-zinc-100',
    navActive: 'bg-amber-500 text-zinc-950 shadow-md',
    navInactive: 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700',
    cardBg: 'bg-zinc-900 border border-zinc-800',
    cardText: 'text-zinc-100',
    cardDesc: 'text-zinc-400',
    priceText: 'text-amber-500',
    radius: 'rounded-none', // Sin bordes
    badgeAgotado: 'bg-zinc-800 text-zinc-500',
  }
};

// --- DATOS DEL MENÚ ---
const menuData: MenuCategory[] = [
  {
    id: 'cafeteria',
    label: 'Cafetería',
    icon: Coffee,
    items: [
      {
        id: 'c1',
        name: 'Café Americano de Especialidad',
        description: 'Extracción en máquina espresso con granos de altura.',
        price: 45,
        imageUrl: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=500&q=80',
        isAvailable: true,
      },
      {
        id: 'c2',
        name: 'Panini Clásico',
        description: 'Jamón de pavo, queso manchego y aderezo de la casa en pan artesanal.',
        price: 85,
        imageUrl: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=500&q=80',
        isAvailable: true,
      },
      {
        id: 'c3',
        name: 'Frappé de Caramelo',
        description: 'Bebida helada con base de café, crema batida y caramelo.',
        price: 75,
        imageUrl: 'https://images.unsplash.com/photo-1660061556018-8f81a7b45391?auto=format&fit=crop&w=500&q=80',
        isAvailable: true,
      }
    ]
  },
  {
    id: 'tradicional',
    label: 'Tradicional',
    icon: Utensils,
    items: [
      {
        id: 't1',
        name: 'Chilaquiles Verdes con Cecina',
        description: 'Totopos crujientes bañados en salsa verde, crema, queso fresco y cecina.',
        price: 120,
        imageUrl: 'https://images.unsplash.com/photo-1628296245038-f995fcceebec?auto=format&fit=crop&w=500&q=80',
        isAvailable: true,
      },
      {
        id: 't2',
        name: 'Menú del Día',
        description: 'Incluye sopa del día, arroz, guisado a elegir y agua fresca.',
        price: 90,
        imageUrl: 'https://images.unsplash.com/photo-1599317585097-4a0b32fb1db9?auto=format&fit=crop&w=500&q=80',
        isAvailable: true,
      },
      {
        id: 't3',
        name: 'Gorditas de Chicharrón Prensado',
        description: 'Masa de maíz rellena de chicharrón, acompañadas de salsa, cebolla y cilantro.',
        price: 45,
        imageUrl: 'https://images.unsplash.com/photo-1512152272829-e3139592d56f?auto=format&fit=crop&w=500&q=80',
        isAvailable: false,
      }
    ]
  },
  {
    id: 'taqueria',
    label: 'Taquería',
    icon: Flame,
    items: [
      {
        id: 'tq1',
        name: 'Orden de Pastor',
        description: 'Cinco tacos de carne al pastor con piña, cebolla y cilantro.',
        price: 75,
        imageUrl: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=500&q=80',
        isAvailable: true,
      },
      {
        id: 'tq2',
        name: 'Gringa Especial',
        description: 'Tortilla de harina con queso fundido y abundante carne al pastor.',
        price: 85,
        imageUrl: 'https://images.unsplash.com/photo-1584984555818-f6df46fdeed4?auto=format&fit=crop&w=500&q=80',
        isAvailable: true,
      }
    ]
  },
  {
    id: 'sushi',
    label: 'Sushi',
    icon: Fish,
    items: [
      {
        id: 's1',
        name: 'Rollo California',
        description: 'Cangrejo, aguacate y pepino, cubierto con ajonjolí tostado.',
        price: 110,
        imageUrl: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=500&q=80',
        isAvailable: true,
      },
      {
        id: 's2',
        name: 'Nigiri de Salmón',
        description: 'Corte fresco de salmón sobre una cama de arroz avinagrado. 2 piezas.',
        price: 95,
        imageUrl: 'https://images.unsplash.com/photo-1583314922259-5197ef001502?auto=format&fit=crop&w=500&q=80',
        isAvailable: true,
      }
    ]
  }
];

export default function DemoMenu() {
  const [activeCategory, setActiveCategory] = useState<string>(menuData[0].id);
  const [activeThemeId, setActiveThemeId] = useState<string>('moderno');

  const activeData = menuData.find(c => c.id === activeCategory) || menuData[0];
  const t = themes[activeThemeId];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } },
    exit: { opacity: 0, scale: 0.95, transition: { duration: 0.15 } }
  };

  return (
    <main className={`min-h-screen font-sans pb-12 transition-colors duration-500 ${t.appBg}`}>
      
      {/* PANEL DE CONTROL DE DEMO (Solo para el vendedor) */}
      <div className="bg-slate-900 text-white py-3 px-4 sticky top-0 z-50 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
        <div className="flex items-center gap-2 font-semibold text-slate-300">
          <Palette size={16} />
          <span>Controles de Demo:</span>
        </div>
        <div className="flex flex-wrap gap-2 justify-center">
          {Object.values(themes).map((themeOption) => (
            <button
              key={themeOption.id}
              onClick={() => setActiveThemeId(themeOption.id)}
              className={`px-3 py-1.5 rounded-md transition-all ${
                activeThemeId === themeOption.id 
                  ? 'bg-blue-500 text-white shadow-sm' 
                  : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
              }`}
            >
              {themeOption.name}
            </button>
          ))}
        </div>
      </div>

      {/* CABECERA DEL MENÚ */}
      <header className={`sticky top-[108px] sm:top-[52px] z-10 pt-6 pb-4 px-4 transition-colors duration-500 ${t.headerBg}`}>
        <div className="max-w-4xl mx-auto">
          <h1 className={`text-3xl font-bold text-center mb-6 transition-colors duration-500 ${t.headerText}`}>
            Menú Digital
          </h1>
          
          <nav className="flex space-x-2 overflow-x-auto pb-2 scrollbar-hide snap-x">
            {menuData.map((category) => {
              const Icon = category.icon;
              const isActive = activeCategory === category.id;
              
              return (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`flex items-center gap-2 px-5 py-3 rounded-full whitespace-nowrap snap-start transition-all duration-300 ${
                    isActive ? t.navActive : t.navInactive
                  }`}
                >
                  <Icon size={18} />
                  <span className="font-medium">{category.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* CONTENIDO DEL MENÚ */}
      <section className="max-w-4xl mx-auto px-4 mt-8">
        {!activeData.items.length && (
          <div className={`flex flex-col items-center justify-center py-12 ${t.cardDesc}`}>
            <Info size={48} className="mb-4" />
            <p>No hay platillos disponibles en esta categoría.</p>
          </div>
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            variants={containerVariants}
            initial="hidden"
            animate="show"
            exit="exit"
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {activeData.items.map((item) => (
              <motion.div
                key={item.id}
                variants={itemVariants}
                className={`overflow-hidden flex transition-all duration-300 hover:scale-[1.02] ${t.cardBg} ${t.radius}`}
              >
                <div className="relative w-1/3 min-h-[140px]">
                  <Image
                    src={item.imageUrl}
                    alt={item.name}
                    fill
                    className={`object-cover transition-all duration-500 ${
                      !item.isAvailable ? 'grayscale opacity-50' : ''
                    }`}
                    sizes="(max-width: 768px) 33vw, 25vw"
                  />
                </div>
                
                <div className="p-4 flex flex-col justify-between w-2/3">
                  <div>
                    <div className="flex justify-between items-start gap-2">
                      <h3 className={`font-bold text-lg leading-tight ${!item.isAvailable ? 'opacity-60' : ''} ${t.cardText}`}>
                        {item.name}
                      </h3>
                      <span className={`font-semibold ${!item.isAvailable ? 'opacity-60 text-gray-400' : t.priceText}`}>
                        ${item.price}
                      </span>
                    </div>
                    <p className={`text-sm mt-2 line-clamp-2 ${t.cardDesc}`}>
                      {item.description}
                    </p>
                  </div>
                  
                  {!item.isAvailable && (
                    <span className={`text-xs font-semibold mt-2 inline-block px-2 py-1 w-max ${t.radius} ${t.badgeAgotado}`}>
                      Agotado
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </section>
    </main>
  );
}