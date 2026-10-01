import { motion } from 'framer-motion'

// Move static data outside component to prevent re-creation on re-renders
const MENU_DATA = [
  {
    id: 1,
    name: 'Espresso',
    description: 'Strong and bold espresso shot',
    price: 3.00,
    image: '/images/espresso.jpg',
  },
  {
    id: 2,
    name: 'Cappuccino',
    description: 'Cappuccino with steamed milk and foam.',
    price: 4.50,
    image: '/images/Cuppuccino.jpeg',
  },
  {
    id: 3,
    name: 'Mocha Latte',
    description: 'Rich and creamy mocha latte with an ice cream topping',
    price: 4.00,
    image: '/images/MochaLatte.jpeg',
  },
  {
    id: 4,
    name: 'Mocha',
    description: 'A luscious blend of rich espresso and steamed milk',
    price: 5.00,
    image: '/images/mocha.jpeg',
  },
  {
    id: 5,
    name: 'Espresso Martini',
    description: 'Bold and sophisticated cocktail blending rich espresso',
    price: 4.00,
    image: '/images/EspressoMartini.jpeg',
  },
]

// Framer Motion Animation Variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

function Menu() {
  return (
    <section id="menu" className="px-4 md:px-8 lg:px-16 pb-16 overflow-hidden">
      <motion.h1
        className="text-3xl md:text-4xl lg:text-5xl text-center mt-20 md:mt-32 mb-8 md:mb-16 font-bold"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        Our Menu
      </motion.h1>

      {/* Mobile: Horizontal scroll, Tablet+: Grid */}
      <motion.div
        className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 overflow-x-auto md:overflow-visible pb-4 md:pb-0 snap-x snap-mandatory md:snap-none"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {MENU_DATA.map((coffee) => (
          <motion.div
            key={coffee.id}
            variants={cardVariants}
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
            className="relative flex-shrink-0 w-80 md:w-auto font-bold text-white text-center rounded-xl overflow-hidden shadow-lg snap-center md:snap-align-none group"
            style={{
              backgroundImage: `url(${coffee.image})`,
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'center',
              backgroundSize: 'cover',
            }}
          >
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/55 transition-colors duration-300" />

            {/* Content */}
            <div className="relative z-10 p-6 md:p-8 min-h-[400px] md:min-h-[450px] flex flex-col justify-between">
              <div>
                <p className="text-3xl md:text-4xl lg:text-5xl mb-6 md:mb-8 font-bold drop-shadow-lg">
                  {coffee.name}
                </p>
              </div>

              <div className="space-y-3">
                <p className="text-base md:text-lg lg:text-xl font-semibold drop-shadow-md">
                  {coffee.description}
                </p>
                <p className="text-2xl md:text-3xl font-bold drop-shadow-md">
                  ${coffee.price.toFixed(2)}
                </p>

                <motion.button
                  className="mt-4 px-6 py-2 text-sm md:text-base text-[#8B6B2E] bg-white/90 backdrop-blur-sm rounded-lg hover:bg-white transition-colors font-semibold shadow-lg"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Order Now
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

export default Menu
