import Link from 'next/link';


export default function AboutPage() {
    return (
        <section id="about" className="py-24 px-6 bg-white">
            <div className="max-w-6xl mx-auto flex flex-col">

                {/* Main nako sa about us */}
                <h2 className="text-4xl md:text-4xl font-black text-black text-center mb-30 mt-[-50px]">
                    About us
                </h2>

                {/* margin gap nako sa about us aron di mo tapot2 */}
                <div className="flex flex-col gap-32">

                    {/* WHO WE ARE GRID */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                        <div className="flex flex-col gap-6">
                            <h3 className="text-2xl font-black text-black ">
                                Who We Are
                            </h3>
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

                    {/* Nig gamit kog grid ari */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
                        <div className="md:mt-24">
                            <h3 className="text-2xl font-black text-black mb-6 uppercase ">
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





    );
}