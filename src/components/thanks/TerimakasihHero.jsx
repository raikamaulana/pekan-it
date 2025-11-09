"use client"
import React from 'react'
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import "../../app/globals.css";

export default function TerimakasihHero({heading, descripsion, button, hrefLink, namaBidang}) {
    return (
        <>
            <div className="bg-mainBlack font-oxanium">
                {/* <!-- Start Hero Section --> */}
                <section className="hero-section-thanks h-screen relative overflow-hidden flex flex-col justify-center items-center text-center px-7 sm:px-16 lg:px-20 bg-mainBlack font-oxanium">
                    <div className='pt-20 md:pt-14'>
                        <div className="font-oxanium z-3 text-white selection:bg-purple-950 selection:text-white">
                            <h1 className="w-fit mx-auto mb-3 selection:bg-purple-900 selection:text-white font-semibold text-xl sm:text-3xl bg-gradient-to-r from-[#00D4FF] to-[#BD63D1] bg-clip-text text-transparent glow-white">{namaBidang}</h1>
                            <h1 className="xl:text-[110px] lg:text-8xl sm:text-7xl text-5xl font-medium sm:font-semibold md:mb-0 transition-all duration-500 text-center glow-cyan tracking-tight">{heading}</h1>
                            <p className="font-medium text-lg leading-6 sm:leading-none sm:text-2xl xl:text-3xl mx-auto w-[90%] mt-8 text-center transition-all duration-500 shadow-text">{descripsion}</p>
                        </div> 
                        <a id="wa-button" href={hrefLink} target='_blank'>
                            <button className="learn-more">
                                <span className="circle" aria-hidden="true">
                                    <span className="icon arrow"></span>
                                </span>
                                <span className="button-text">{button}</span>
                            </button>
                        </a>
                    </div>
                </section>
                {/* <!-- End Hero Section --> */}
            </div>
        </>
    )
}
