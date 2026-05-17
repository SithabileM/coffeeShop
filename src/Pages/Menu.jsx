import {motion} from 'framer-motion'

function Menu(){
    const data = [{
        id:1,
        name: 'Espresso',
        description: 'strong and bold espresso shot',
        price: 3.00,
        image: '/images/espresso.jpg'

    },
{
    id:2,
    name: 'Cappuccino',
    description: 'Cappuccino with steamed milk and foam.',
    price: 4.50,
    image: '/images/Cuppuccino.jpeg',
},
{
    id:3,
    name: 'Mocha Latte',
    description: 'Rich and creamy mocha latte with an ice cream topping',
    price: 4.00,
    image: '/images/MochaLatte.jpeg',
},
{
    id:4,
    name: 'Mocha',
    description: 'A luscious blend of rich espresso and steamed milk',
    price: 5.00,
    image: '/images/mocha.jpeg',
},
    {id:5,
    name: 'Espresso Martini',
    description: 'Bold and sophisticated cocktail blending rich espresso',
    price: 4.00,
    image: '/images/EspressoMartini.jpeg',}]


    return(
        <section id='menu' className='px-4 md:px-8 lg:px-16 pb-16'>
            <h1 className="text-3xl md:text-4xl lg:text-5xl text-center mt-20 md:mt-32 mb-8 md:mb-16 font-bold">
                Our Menu
            </h1>
            
            {/* Mobile: Horizontal scroll, Tablet+: Grid */}
            <div className='flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 overflow-x-auto md:overflow-visible pb-4 md:pb-0 snap-x snap-mandatory md:snap-none'>
            {data.map(coffee =>(
                <div 
                    key={coffee.id} 
                    className='relative flex-shrink-0 w-80 md:w-auto font-bold text-white text-center rounded-xl overflow-hidden shadow-lg snap-center md:snap-align-none group'
                    style={{
                        backgroundImage: `url(${coffee.image})`,
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "center",
                        backgroundSize: "cover"
                    }}
                >
                    {/* Dark overlay for better text readability */}
                    <div className='absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors'></div>
                    
                    {/* Content */}
                    <div className='relative z-10 p-6 md:p-8 min-h-[400px] md:min-h-[450px] flex flex-col justify-between'>
                        <div>
                            <p className="text-3xl md:text-4xl lg:text-5xl mb-6 md:mb-8 font-bold drop-shadow-lg">
                                {coffee.name}
                            </p>
                        </div>
                        
                        <div className='space-y-3'>
                            <p className='text-base md:text-lg lg:text-xl font-semibold drop-shadow-md'>
                                {coffee.description}
                            </p>
                            <p className='text-2xl md:text-3xl font-bold drop-shadow-md'>
                                ${coffee.price.toFixed(2)}
                            </p>
                        
                            <motion.button 
                                className='mt-4 px-6 py-2 text-sm md:text-base text-[#8B6B2E] bg-white/90 backdrop-blur-sm rounded-lg hover:bg-white transition-colors font-semibold shadow-lg'
                                whileHover={{scale:1.05 }}
                                whileTap={{scale:0.95}}
                            >
                                Order Now
                            </motion.button>
                        </div>
                    </div>
                </div>
            ))}
            </div>
            
        </section>
    )
}
export default Menu
