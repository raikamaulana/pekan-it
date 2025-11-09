'use client';
import React from 'react';
import "../../app/globals.css";
import { useRouter } from 'next/navigation';

export default function TerimakasihSection() {
    const router = useRouter();
    return (
        <>
            <div className="bg-mainBlack font-oxanium">
                {/* <!-- Start Thanks Section --> */}
                <section className="relative h-screen flex justify-center items-center overflow-hidden text-center flex-col gap-10 px-7 sm:px-16 lg:px-20">
                    <img className="elipse1 select-none" src="/icons/ellipse-1.png" alt="Elipse 1" />
                    <img className="elipse2 select-none" src="/icons/ellipse-2.png" alt="Elipse 2" />
                    <div className="text-center transition-all duration-500 relative">
                        <h1 className="text-white inline font-semibold text-5xl sm:text-6xl lg:text-7xl selection:bg-purple-900 selection:text-white text-center relative shadow-text">
                            Express Your
                        </h1>
                        <h1 className="w-fit block mx-auto mt-2 sm:mt-0 sm:inline selection:bg-purple-900 selection:text-white font-semibold text-5xl sm:text-6xl lg:text-7xl bg-gradient-to-r from-[#402DAE] to-[#BD63D1] bg-clip-text text-transparent drop-shadow-text"> Spirit!</h1>
                        <p className='w-full sm:w-[90%] md:w-[80%] lg:w-[60%] mx-auto selection:bg-purple-900 text-white text-center text-lg sm:text-xl lg:text-2xl mt-8'>Ekspresikan antusiasmu dengan pakai dan unggah twibbon ke Instagram! Twibbon bisa diakses pada tombol di bawah.</p>
                    </div>
                    <div className="thanks-buttons">     
                        <button className="btn"><a href="https://twibbo.nz/twibbonpekanit2025" target="_blank" className="flex w-full h-full justify-center items-center">Klik Disini!</a></button>               
                        <button className="btn-1" onClick={() => router.push("/pekan-it/")}>Kembali</button>
                    </div>
                </section>
                {/* <!-- End Thanks Section --> */}
            </div>
        </>
    )
}
