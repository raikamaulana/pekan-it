"use client"
import React from 'react'
import { useState } from 'react';
import "../../app/globals.css";

export default function Dokumentasi() {
    const [popupActive, setPopupActive] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);

    const openPopup = (i) => {
        setCurrentIndex(i);
        setPopupActive(true);
    };

    const closePopup = () => {
        setPopupActive(false);
    };

    const nextImage = () => {
        setCurrentIndex((prev) => (prev < 19 ? prev + 1 : 0)); // total 20 gambar
    };

    const prevImage = () => {
        setCurrentIndex((prev) => (prev > 0 ? prev - 1 : 19));
    };

    return (
        <>
        <section className="pb-36 pt-26 md:pt-27 lg:pt-28 px-7 sm:px-16 lg:px-20 bg-mainBlack transition-all duration-500 font-jakarta relative">
            <div className="text-center mb-5 md:mb-10">
                <h1 className="font-bold text-5xl sm:text-6xl lg:text-7xl xl:text-8xl selection:bg-purple-900 selection:text-white bg-gradient-to-b from-biruGradien to-unguGradien bg-clip-text text-transparent relative glow-purple">
                    Dokumentasi
                </h1>
                <p className='w-full max-w-3xl mx-auto selection:bg-purple-900 text-white text-center text-base sm:text-lg md:text-xl lg:text-2xl mt-5 md:mt-8'>Dokumentasi ini menjadi bukti nyata partisipasi aktif mahasiswa dalam kegiatan ini.</p>
            </div>
            <div className="slider">
                <div className='slide-track'>
                    {/* 5 SLIDES */}
                    <div 
                        className="slide h-[150px] md:h-[270px] w-[352px] md:w-[462px]"
                        onClick={() => openPopup(0)}>
                        <div className="overlay">
                            Klik untuk selengkapnya
                        </div>
                        <img src="/dokumentasi/pekan-it-dokumentasi-1.webp" alt="dokumentasi" loading="lazy" className="image-popup" />
                    </div>
                    <div 
                        className="slide h-[150px] md:h-[270px] w-[208px] md:w-[278px]"
                        onClick={() => openPopup(1)}>
                        <div className="overlay">
                            Klik untuk selengkapnya
                        </div>
                        <img src="/dokumentasi/pekan-it-dokumentasi-2.webp" alt="dokumentasi" loading="lazy" className="image-popup" />
                    </div>
                    <div 
                        className="slide h-[150px] md:h-[270px] w-[278px] md:w-[348px]"
                        onClick={() => openPopup(2)} >
                        <div className="overlay">
                            Klik untuk selengkapnya
                        </div>
                        <img src="/dokumentasi/pekan-it-dokumentasi-3.webp" alt="dokumentasi" loading="lazy" className="image-popup"
                        onClick={() => openPopup(2)} />
                    </div>
                    <div className="slide h-[150px] md:h-[270px] w-[352px] md:w-[462px]">
                        <div className="overlay">
                            Klik untuk selengkapnya
                        </div>
                        <img src="/dokumentasi/pekan-it-dokumentasi-4.webp" alt="dokumentasi" loading="lazy" className="image-popup"
                        onClick={() => openPopup(3)} />
                    </div>
                    <div className="slide h-[150px] md:h-[270px] w-[208px] md:w-[278px]">
                        <div className="overlay">
                            Klik untuk selengkapnya
                        </div>
                        <img src="/dokumentasi/pekan-it-dokumentasi-5.webp" alt="dokumentasi" loading="lazy" className="image-popup"
                        onClick={() => openPopup(4)} />
                    </div>

                    {/* 5 SLIDES SAMA DOUBLE */}
                    <div className="slide h-[150px] md:h-[270px] w-[278px] md:w-[348px]">
                        <div className="overlay">
                            Klik untuk selengkapnya
                        </div>
                        <img src="/dokumentasi/pekan-it-dokumentasi-6.webp" alt="dokumentasi" loading="lazy" className="image-popup"
                        onClick={() => openPopup(5)} />
                    </div>
                    <div className="slide h-[150px] md:h-[270px] w-[352px] md:w-[462px]">
                        <div className="overlay">
                            Klik untuk selengkapnya
                        </div>
                        <img src="/dokumentasi/pekan-it-dokumentasi-7.webp" alt="dokumentasi" loading="lazy" className="image-popup"
                        onClick={() => openPopup(6)} />
                    </div>
                    <div className="slide h-[150px] md:h-[270px] w-[208px] md:w-[278px]">
                        <div className="overlay">
                            Klik untuk selengkapnya
                        </div>
                        <img src="/dokumentasi/pekan-it-dokumentasi-8.webp" alt="dokumentasi" loading="lazy" className="image-popup"
                        onClick={() => openPopup(7)} />
                    </div>
                    <div className="slide h-[150px] md:h-[270px] w-[278px] md:w-[348px]">
                        <div className="overlay">
                            Klik untuk selengkapnya
                        </div>
                        <img src="/dokumentasi/pekan-it-dokumentasi-9.webp" alt="dokumentasi" loading="lazy" className="image-popup"
                        onClick={() => openPopup(8)} />
                    </div>
                    <div className="slide h-[150px] md:h-[270px] w-[352px] md:w-[462px]">
                        <div className="overlay">
                            Klik untuk selengkapnya
                        </div>
                        <img src="/dokumentasi/pekan-it-dokumentasi-10.webp" alt="dokumentasi" loading="lazy" className="image-popup"
                        onClick={() => openPopup(9)} />
                    </div>
                </div>
            </div>
            <span className="md:hidden font-oxanium block text-center left-0 right-0 text-white text-sm">Klik gambar untuk selengkapnya</span>
            <div className="slider">
                <div className='slide-track-2'>
                    {/* 5 SLIDES */}
                    <div className="slide h-[150px] md:h-[270px] w-[352px] md:w-[462px]">
                        <div className="overlay">
                            Klik untuk selengkapnya
                        </div>
                        <img src="/dokumentasi/pekan-it-dokumentasi-11.webp" alt="dokumentasi" loading="lazy" className="image-popup"
                        onClick={() => openPopup(10)} />
                    </div>
                    <div className="slide h-[150px] md:h-[270px] w-[208px] md:w-[278px]">
                        <div className="overlay">
                            Klik untuk selengkapnya
                        </div>
                        <img src="/dokumentasi/pekan-it-dokumentasi-12.webp" alt="dokumentasi" loading="lazy" className="image-popup"
                        onClick={() => openPopup(11)} />
                    </div>
                    <div className="slide h-[150px] md:h-[270px] w-[278px] md:w-[348px]">
                        <div className="overlay">
                            Klik untuk selengkapnya
                        </div>
                        <img src="/dokumentasi/pekan-it-dokumentasi-13.webp" alt="dokumentasi" loading="lazy" className="image-popup"
                        onClick={() => openPopup(12)} />
                    </div>
                    <div className="slide h-[150px] md:h-[270px] w-[352px] md:w-[462px]">
                        <div className="overlay">
                            Klik untuk selengkapnya
                        </div>
                        <img src="/dokumentasi/pekan-it-dokumentasi-14.webp" alt="dokumentasi" loading="lazy" className="image-popup"
                        onClick={() => openPopup(13)} />
                    </div>
                    <div className="slide h-[150px] md:h-[270px] w-[208px] md:w-[278px]">
                        <div className="overlay">
                            Klik untuk selengkapnya
                        </div>
                        <img src="/dokumentasi/pekan-it-dokumentasi-15.webp" alt="dokumentasi" loading="lazy" className="image-popup"
                        onClick={() => openPopup(14)} />
                    </div>

                    {/* 5 SLIDES SAMA DOUBLE */}
                    <div className="slide h-[150px] md:h-[270px] w-[278px] md:w-[348px]">
                        <div className="overlay">
                            Klik untuk selengkapnya
                        </div>
                        <img src="/dokumentasi/pekan-it-dokumentasi-16.webp" alt="dokumentasi" loading="lazy" className="image-popup"
                        onClick={() => openPopup(15)} />
                    </div>
                    <div className="slide h-[150px] md:h-[270px] w-[352px] md:w-[462px]">
                        <div className="overlay">
                            Klik untuk selengkapnya
                        </div>
                        <img src="/dokumentasi/pekan-it-dokumentasi-17.webp" alt="dokumentasi" loading="lazy" className="image-popup"
                        onClick={() => openPopup(16)} />
                    </div>
                    <div className="slide h-[150px] md:h-[270px] w-[208px] md:w-[278px]">
                        <div className="overlay">
                            Klik untuk selengkapnya
                        </div>
                        <img src="/dokumentasi/pekan-it-dokumentasi-18.webp" alt="dokumentasi" loading="lazy" className="image-popup"
                        onClick={() => openPopup(17)} />
                    </div>
                    <div className="slide h-[150px] md:h-[270px] w-[278px] md:w-[348px]">
                        <div className="overlay">
                            Klik untuk selengkapnya
                        </div>
                        <img src="/dokumentasi/pekan-it-dokumentasi-19.webp" alt="dokumentasi" loading="lazy" className="image-popup"
                        onClick={() => openPopup(18)} />
                    </div>
                    <div className="slide h-[150px] md:h-[270px] w-[352px] md:w-[462px]">
                        <div className="overlay">
                            Klik untuk selengkapnya
                        </div>
                        <img src="/dokumentasi/pekan-it-dokumentasi-20.webp" alt="dokumentasi" loading="lazy" className="image-popup"
                        onClick={() => openPopup(19)} />
                    </div>
                </div>
            </div>

            {/* popup */}
            {popupActive && (
                <div className={`popup ${popupActive ? "active" : ""} z-[999] transition-all duration-500`}>
                    {/* top bar */}
                    <span className="close-btn" onClick={closePopup}>
                        <svg viewBox="0 0 56.326 56.326" xmlns="http://www.w3.org/2000/svg" fill="#000000"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"> <path id="Path_14" data-name="Path 14" d="M477.613,422.087l25.6-25.6a1.5,1.5,0,0,0-2.122-2.121l-25.6,25.6-25.6-25.6a1.5,1.5,0,1,0-2.121,2.121l25.6,25.6-25.6,25.6a1.5,1.5,0,0,0,2.121,2.122l25.6-25.6,25.6,25.6a1.5,1.5,0,0,0,2.122-2.122Z" transform="translate(-447.328 -393.924)" fill="#000000"></path> </g></svg>
                    </span>
                    {/* arrows */}
                    <button className="arrow-btn left-arrow" onClick={prevImage}><img src="/icons/arrow.png" alt="Right Arrow" /></button>
                    <button className="arrow-btn right-arrow" onClick={nextImage}><img src="/icons/arrow.png" alt="Left Arrow" /></button>
                    {/* image */}
                    <img src={`/dokumentasi/pekan-it-dokumentasi-${currentIndex + 1}.webp`} className="large-image" alt={`Dokumentasi ${currentIndex + 1}`} />
                    {/* image-index */}
                    <h1 className="index">0{currentIndex + 1}</h1>
                </div>
            )}
        </section>
        </>
    )
}
