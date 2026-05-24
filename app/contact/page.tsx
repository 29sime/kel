"use client";

import Link from "next/link";

export default function ContactPage() {
    return (
        <>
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
                                 src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d169.25774242502362!2d123.9472010071126!3d10.263207933214407!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x33a99bee849e3a77%3A0x742d8add1c5aa480!2sPamasoul%20Tackle%20Shop!5e1!3m2!1sen!2sph!4v1779490439022!5m2!1sen!2sph"
                                   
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
                                        placeholder="Send Message...."
                                        className="w-full p-3 bg-white rounded-md border-none focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm resize-none"
                                    />
                                </div>

                                <div className="text-center pt-2">
                                    <button type="submit" className="bg-[#ffffff] text-black text-xs font-bold uppercase px-8 py-2 rounded-full hover:bg-blue-700 hover:text-white transition shadow-sm">
                                        Send
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

           
        </>
    );
}