import { motion } from 'framer-motion';

const MENU_DATA = [
  {
    id: 1,
    name: 'Espresso',
    description: 'Strong and bold espresso shot with rich, golden crema.',
    price: 3.00,
    image: '/images/espresso.jpg',
  },
  {
    id: 2,
    name: 'Cappuccino',
    description: 'Perfect balance of espresso, steamed milk, and velvety foam.',
    price: 4.50,
    image: '/images/Cuppuccino.jpeg',
  },
  {
    id: 3,
    name: 'Mocha Latte',
    description: 'Rich mocha latte topped with vanilla bean ice cream.',
    price: 4.00,
    image: '/images/MochaLatte.jpeg',
  },
  {
    id: 4,
    name: 'Mocha',
    description: 'A luscious blend of rich espresso and steamed dark chocolate.',
    price: 5.00,
    image: '/images/mocha.jpeg',
  },
  {
    id: 5,
    name: 'Espresso Martini',
    description: 'Bold cocktail blending cold brew espresso with premium liqueur.',
    price: 4.00,
    image: '/images/EspressoMartini.jpeg',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

function Menu() {
  return (
    <section id="menu" className="px-4 md:px-8 lg:px-16 pb-16">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="font-serif text-3xl md:text-4xl lg:text-5xl text-center mt-20 md:mt-32 mb-8 md:mb-16 font-bold tracking-tight text-amber-100"
      >
        Our Menu
      </motion.h1>

      <motion.div
        className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 lg:gap-12 overflow-x-auto md:overflow-visible pb-6 md:pb-0 snap-x snap-mandatory md:snap-none"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
      >
        {MENU_DATA.map((coffee) => (
          <motion.div
            key={coffee.id}
            variants={cardVariants}
            whileHover={{ y: -6 }}
            className="relative flex-shrink-0 w-80 md:w-auto rounded-2xl overflow-hidden shadow-xl snap-center md:snap-align-none group transition-all duration-300 hover:shadow-2xl hover:shadow-amber-900/20 border border-stone-800/80"
            style={{
              backgroundImage: `url(${coffee.image})`,
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'center',
              backgroundSize: 'cover',
            }}
          >
            {/* Multi-stage dark gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/20 group-hover:from-black transition-colors duration-300" />

            {/* Content Container */}
            <div className="relative z-10 p-6 md:p-8 min-h-[420px] md:min-h-[460px] flex flex-col justify-between text-left">
              <div>
                <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl font-bold text-stone-100 drop-shadow-md tracking-normal">
                  {coffee.name}
                </h2>
              </div>

              <div className="space-y-4">
                {/* Description: soft muted cream, light font weight, relaxed leading */}
                <p className="font-sans text-sm md:text-base text-stone-300/90 font-normal leading-relaxed drop-shadow-sm">
                  {coffee.description}
                </p>

                {/* Price: rich gold accent, bold heavy weight */}
                <p className="font-sans text-2xl md:text-3xl font-extrabold text-amber-300 tracking-tight drop-shadow-sm">
                  ${coffee.price.toFixed(2)}
                </p>

                {/* Action button */}
                <motion.button
                  className="w-full mt-2 py-3 px-6 text-sm md:text-base text-stone-950 bg-amber-400 hover:bg-amber-300 rounded-xl font-bold tracking-wide transition-colors duration-200 shadow-md shadow-amber-950/40"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Order Now
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

export default Menu;