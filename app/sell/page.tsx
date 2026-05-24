

import Link from 'next/link';


interface Product {
    id: number;
    name: string;
    price: string;
    img: string;
    available: boolean;
}


export default function SellProductPage() {  
    
    // Array holding your products
    const products: Product[] = [
        { id: 1, name: "27g Redhead minnows and more...", price: "₱ 300.00", img: "/Images/pic1.webp", available: false },
        { id: 2, name: "Soft plastic fishing lure", price: "₱ 250.00", img: "/Images/pic2.webp", available: false },
        { id: 3, name: "Fishing tackle utility bag", price: "₱ 600.00", img: "/Images/pic3.webp", available: false }, 
        { id: 4, name: "UL 612 Lure weight 2-8g", price: "₱ 2,000.00", img: "/Images/pic4.webp", available: false },
        { id: 5, name: "Lures", price: "₱ 500.00", img: "/Images/pic5.webp", available: false },
        { id: 6, name: "Pamasol T-shirt", price: "₱ 800.00", img: "/Images/pic6.webp", available: false }, 
        { id: 7, name: "Brovis Fishing line", price: "₱ 650.00", img: "/Images/pic6.webp", available: true },
        { id: 8, name: "Bearking Soft Lures", price: "₱ 600.00", img: "/Images/pic6.webp", available: true },
    ];

    return (
        <>
                        {/* SECTION 4: SELL PRODUCTS GRID */}
            <section id="Sell-Products" className="flex flex-col items-center justify-center py-24 px-6 bg-white">
                <h2 className="text-4xl font-black text-black text-center mb-20 uppercase tracking-wide">
                    Sell Product
                </h2>

                {/* ADDED RESPONSIVE BREAKPOINTS: 1 col on mobile, 2 on tablet, 3 on laptop, 4 on desktops/TVs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-20 justify-items-center max-w-7xl w-full">
                    {products.map((product) => (
                        <div
                            key={product.id}
                            className="bg-[#EAEAEA] rounded-[20px] p-4 w-[300px] flex flex-col items-center justify-between text-center shadow-sm"
                        >
                            {/* Image Container Box */}
                            <div className="group relative w-full h-[129px] overflow-hidden rounded-[15px] mb-5 bg-white flex items-center justify-center cursor-pointer">
                                <img
                                    src={product.img}
                                    alt={product.name}
                                    className="w-full h-full object-cover"
                                />

                                {/* ari asa nimo makita ang available og dili available */}
                                <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity duration-200">
                                    {product.available ? (
                                        <span className="text-white text-[12px] font-black uppercase px-4 py-1.5 ">
                                            Available
                                        </span>
                                    ) : (
                                        <span className="text-white text-[12px] font-black uppercase px-4 py-1.5 ">
                                            Not Available
                                        </span>
                                    )}
                                </div>
                            </div>

                            {/* Text Context Container */}
                            <div className="flex-1 flex flex-col justify-between w-full">
                                <h3 className="text-[20px] font-large text-gray-800 line-clamp-2 px-1 mb-1 leading-tight min-h-[24px]">
                                    {product.name}
                                </h3>

                                <p className="text-[20px] text-gray-600 mb-2">
                                    Price: <span className="font-semibold text-gray-900">{product.price}</span>
                                </p>
                                 <button className="mt-3 w-full bg-red-500 text-white py-3 rounded-xl font-semibold hover:bg-gray-800 transition">Buy now</button>

                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </>
    );
}
