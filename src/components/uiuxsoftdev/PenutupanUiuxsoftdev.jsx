'use client';
import TerimakasihHero from "../thanks/TerimakasihHero";
import { useEffect } from "react";

export default function PenutupanUiuxsoftdev() {
    useEffect(() => {
        // Mencegah Inspect Element dan View Source
        const blockKeys = (event) => {
        if (
            (event.ctrlKey &&
            ["u", "i", "j", "s"].includes(event.key.toLowerCase())) ||
            (event.ctrlKey &&
            event.shiftKey &&
            ["i", "j", "c"].includes(event.key.toLowerCase())) ||
            event.key === "F12"
        ) {
            event.preventDefault();
            console.log("Inspect Element telah dinonaktifkan!");
        }
        };

        // Mencegah Klik Kanan
        const blockContextMenu = (event) => {
        event.preventDefault();
        };

        // Mencegah Drag & Drop
        const blockDragStart = (event) => {
        event.preventDefault();
        };

        // Mencegah Klik Kanan pada Semua Gambar
        const blockImgContext = () => {
        document.querySelectorAll("img").forEach((img) => {
            img.addEventListener("contextmenu", blockContextMenu);
        });
        };

        document.addEventListener("keydown", blockKeys);
        document.addEventListener("contextmenu", blockContextMenu);
        document.addEventListener("dragstart", blockDragStart);
        blockImgContext();

        // Cleanup agar tidak memory leak
        return () => {
            document.removeEventListener("keydown", blockKeys);
            document.removeEventListener("contextmenu", blockContextMenu);
            document.removeEventListener("dragstart", blockDragStart);
            document.querySelectorAll("img").forEach((img) => {
            img.removeEventListener("contextmenu", blockContextMenu);
        });
        };
    }, []);

    return (
        <>
        {/* <Hero heading="Daftar Lomba" category="UI/UX & Software Development" />
        <Uiuxsoftdev /> */}
        <TerimakasihHero heading="Pendaftaran Telah Ditutup." descripsion="Terimakasih atas antusias anda. Nantikan informasi lebih lanjut di media sosial kami" button="KEMBALI" hrefLink="/pekan-it/" namaBidang="UI/UX & Software Development" />
        </>
    );
}

