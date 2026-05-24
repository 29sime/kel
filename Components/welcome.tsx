"use client";



import { useState } from "react";

import { useRouter } from "next/navigation";

import Link from "next/link";

import CheckoutModal from "./CheckoutModal"; // Import your payment modal



interface Product {

    id: number;

    name: string;

    price: string;

    img: string;

    available: boolean;

}



export default function Home() {

    const router = useRouter();

    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);



    // --- CHECKOUT STATES ---

    const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);

    const [checkoutProductName, setCheckoutProductName] = useState("");

    const [checkoutProductPrice, setCheckoutProductPrice] = useState(0);



    // --- AUTHENTICATION STATES ---

    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

    const [authMode, setAuthMode] = useState<"login" | "signup">("login");

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const [name, setName] = useState(""); // For sign up

    const [loading, setLoading] = useState(false);

    const [errorMessage, setErrorMessage] = useState("");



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



    // --- HANDLERS ---

    const openAuthModal = (mode: "login" | "signup") => {

        setAuthMode(mode);

        setErrorMessage("");

        setIsAuthModalOpen(true);

    };



    // New unified handler for the Buy Button click

    const handleBuyClick = (product: Product) => {

        const token = localStorage.getItem("token");



        if (!token) {

            // User is not authenticated: prompt login workflow

            setSelectedProduct(product);

            openAuthModal("login");

        } else {

            // User is logged in: Prepare numbers and open checkout modal

            // Removes '₱', commas, and whitespace to convert raw string text into a number format

            const cleanPrice = parseFloat(product.price.replace(/[₱,\s]/g, ""));

            setCheckoutProductName(product.name);

            setCheckoutProductPrice(cleanPrice);

            setIsCheckoutModalOpen(true);

        }

    };



    const handleAuthSubmit = async (e: React.FormEvent) => {

        e.preventDefault();

        setLoading(true);

        setErrorMessage("");



        const endpoint = authMode === "login"

            ? "http://localhost:8000/api/auth/login"

            : "http://localhost:8000/api/auth/register";



        const payload = authMode === "login"

            ? { email, password }

            : { name, email, password };



        try {

            const res = await fetch(endpoint, {

                method: "POST",

                headers: {

                    "Content-Type": "application/json",

                    "Accept": "application/json"

                },

                body: JSON.stringify(payload),

            });



            const data = await res.json();



            if (!res.ok || !data.success) {

                throw new Error(data.message || "Authentication processing failed.");

            }



            // Store credentials securely

            localStorage.setItem("token", data.token);

            localStorage.setItem("user", JSON.stringify(data.user));



            const userRole = data.user?.role || data.role;



            setIsAuthModalOpen(false);



            // Route structural handling based on role permissions

            if (userRole === "admin") {

                alert("Welcome back, Boss! Redirecting to Admin Panel...");

                window.location.href = "http://localhost:3001/dashboard";

            } else {

                alert(authMode === "login" ? "Log in successful!" : "Account registered successfully!");

                router.refresh();

            }

        } catch (err: any) {

            console.error("Auth Failure:", err);

            setErrorMessage(err.message || "Could not connect to authentication services.");

        } finally {

            setLoading(false);

        }

    };



    return (

        <>

            {/* SECTION 1: HERO */}

            <section className="relative h-[calc(100vh-80px)] w-full flex items-center justify-center">

                <div

                    className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"

                    style={{ backgroundImage: "url('/Images/Pamasoul.webp')" }}

                />

                <div className="absolute inset-0 z-10 bg-black/40" />



                <div className="relative z-20 flex flex-col text-center p-10">

                    {/* Tiny discrete trigger allowing admins to pull up auth directly from Hero */}



                    <h1 className="text-2xl md:text-4xl font-black text-white mb-8 uppercase tracking-tighter leading-none">

                        Welcome to Pamasoul Tackle Shop

                    </h1>

                    <p className="text-white text-xl md:text-3xl font-bold mb-4">

                        Your trusted tackle shop in Cebu City.

                    </p>

                    <p className="text-white/80 text-lg md:text-xl font-medium mb-12">

                        Our passion for fishing drives everything we do.

                    </p>

                    <div>

                        <button

                            onClick={() => openAuthModal("login")}

                            className="bg-white text-black px-8 py-3 rounded-2xl font-black text-sm uppercase hover:bg-blue-500 hover:text-white transition"

                        >

                            Let's Shop Now!

                        </button>

                    </div>

                </div>

            </section>



            {/* SECTION 2 and 3: ABOUT CONTENT */}

            <section id="about" className="py-24 px-6 bg-white">

                <div className="max-w-6xl mx-auto flex flex-col">

                    <h2 className="text-4xl md:text-4xl font-black text-black text-center mb-20">

                        About us

                    </h2>



                    <div className="flex flex-col gap-32">

                        {/* WHO WE ARE GRID */}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

                            <div className="flex flex-col gap-6">

                                <h3 className="text-2xl font-black text-black">Who We Are</h3>

                                <div className="space-y-6 text-black text-lg md:text-xl">

                                    <p>

                                        Pamasoul Tackle Shop is Cebu’s <br />

                                        local haven for passionate anglers <br />

                                        a place where you’ll find more than just equipment.

                                    </p>

                                    <p>

                                        Founded by fishermen, <br />

                                        for fishermen, our team lives and breathes the ocean, <br />

                                        reefs and shoreline of the Visayas region.

                                    </p>

                                </div>

                            </div>



                            <div className="flex justify-center md:justify-end">

                                <img

                                    src="/Images/standing man.jpg"

                                    alt="Pamasoul Team"

                                    className="rounded-[40px] w-full max-w-md aspect-square object-cover shadow-sm"

                                />

                            </div>

                        </div>



                        {/* WHAT WE DO GRID */}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">

                            <div className="md:mt-24">

                                <h3 className="text-2xl font-black text-black mb-6 uppercase">

                                    What We Do

                                </h3>

                                <p className="text-black text-lg md:text-xl font-medium leading-relaxed max-w-lg">

                                    We carry top international brands alongside locally proven bait and tackle

                                    items from light shore setups to heavy-duty offshore rigs. If it works in

                                    Philippine waters, it's in our store. Our staff are also ready to help you

                                    pick the right gear, rig it up, and get you on your way.

                                </p>

                            </div>



                            <div className="flex justify-center md:justify-end">

                                <img

                                    src="/Images/workers.jpg"

                                    alt="Inside Pamasoul Tackle Shop"

                                    className="rounded-[40px] w-full max-w-md aspect-square object-cover shadow-sm"

                                />

                            </div>

                        </div>

                    </div>

                </div>

            </section>



            {/* SECTION 4: SELL PRODUCTS GRID */}

            <section id="Sell-Products" className="flex flex-col items-center justify-center py-24 px-6 bg-white">

                <h2 className="text-4xl font-black text-black text-center mb-20 uppercase tracking-wide">

                    Sell Product

                </h2>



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



                                <button

                                    onClick={() => handleBuyClick(product)} // Updated click tracking event handler

                                    className="mt-3 w-full bg-red-500 text-white py-3 rounded-xl font-semibold hover:bg-gray-800 transition"

                                >

                                    Buy

                                </button>

                            </div>

                        </div>

                    ))}=

                </div>

            </section>



            {/* SECTION 5: CONTACT US */}

            <section id="contact" className="py-24 px-6 bg-white text-black">

                <div className="max-w-6xl mx-auto">

                    <h2 className="text-4xl font-black text-center mb-16 uppercase tracking-wide">

                        Contact Us

                    </h2>



                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">

                        {/* Left Side: Live Google Map and Info */}

                        <div className="flex flex-col gap-8">

                            <div className="w-full h-[280px] rounded-[15px] overflow-hidden border border-gray-200 shadow-sm">

                                <iframe

                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3925.875323412353!2d123.95155707601614!3d10.271630989847663!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x33a9bbee849e3a77%3A0x742d8add1c5aa480!2sPamasoul%20Tackle%20Shop!5e0!3m2!1sen!2sph!4v1716310000000!5m2!1sen!2sph"

                                    className="w-full h-full border-0"

                                    allowFullScreen={true}

                                    loading="lazy"

                                    referrerPolicy="no-referrer-when-downgrade"

                                />

                            </div>



                            <div className="space-y-6">

                                <div>

                                    <h4 className="text-lg font-bold mb-1">Address</h4>

                                    <p className="text-gray-700 font-medium">Cordova, Philippines, Cebu</p>

                                </div>

                                <div>

                                    <h4 className="text-lg font-bold mb-1">Mobile</h4>

                                    <p className="text-gray-700 font-medium">0963 900 3522</p>

                                </div>

                                <div className="pt-2">

                                    <a

                                        href="https://www.facebook.com/profile.php?id=100064144030500"

                                        target="_blank"

                                        rel="noopener noreferrer"

                                        className="inline-flex items-center gap-2 text-black font-bold text-sm hover:text-blue-900 transition"

                                    >

                                        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">

                                            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />

                                        </svg>

                                        Visit Our Facebook Page

                                    </a>

                                </div>

                            </div>

                        </div>



                        {/* Right Side: Form Card */}

                        <div className="bg-[#D9D9D9] p-8 rounded-[30px] shadow-sm max-w-md w-full mx-auto md:ml-auto">

                            <h3 className="text-xl font-bold text-center mb-6">Get in Touch</h3>



                            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>

                                <div className="grid grid-cols-2 gap-4">

                                    <div>

                                        <label className="block text-xs font-semibold text-gray-700 mb-1">First name</label>

                                        <input type="text" className="w-full px-3 py-2 bg-white rounded-md border-none focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" />

                                    </div>

                                    <div>

                                        <label className="block text-xs font-semibold text-gray-700 mb-1">Last name</label>

                                        <input type="text" className="w-full px-3 py-2 bg-white rounded-md border-none focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" />

                                    </div>

                                </div>



                                <div>

                                    <label className="block text-xs font-semibold text-gray-700 mb-1">Gmail</label>

                                    <input type="email" className="w-full px-3 py-2 bg-white rounded-md border-none focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" />

                                </div>



                                <div>

                                    <textarea

                                        rows={4}

                                        placeholder="Send Massage...."

                                        className="w-full p-3 bg-white rounded-md border-none focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm resize-none"

                                    />

                                </div>



                                <div className="text-center pt-2">

                                    <button type="submit" className="bg-[#ffffff] text-black text-xs font-bold uppercase px-8 py-2 rounded-full hover:bg-blue-700 transition shadow-sm">

                                        Send

                                    </button>

                                </div>

                            </form>

                        </div>

                    </div>

                </div>

            </section>







            {/* --- CHECKOUT COMPONENT POPUP MODAL --- */}

            <CheckoutModal

                isOpen={isCheckoutModalOpen}

                onClose={() => setIsCheckoutModalOpen(false)}

                productName={checkoutProductName}

                productPrice={checkoutProductPrice}

            />

        </>

    );

}

