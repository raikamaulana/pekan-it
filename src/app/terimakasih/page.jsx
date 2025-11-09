'use client';
import Terimakasih from "@/components/thanks/TerimakasihHero";
import TerimakasihSection from "@/components/thanks/TerimakasihSection";
import { useEffect, useState } from "react";

export default function Home() {
  const [waLink, setWaLink] = useState("#");
  
  useEffect(() => {
    // Ambil query param dari URL
    const searchParams = new URLSearchParams(window.location.search);
    const jenis = searchParams.get("jenis")?.toLowerCase();

    // Mapping jenis kegiatan ke link grup WA
    const linkWA = {
    cp: "https://chat.whatsapp.com/DVPy7LsZkOE0TkXQGxEG5y",
    uiux: "https://chat.whatsapp.com/FWaAH98K5DxBPh24bvdQjl",
    softdev: "https://chat.whatsapp.com/IHi739y7m8xLO6KH99RwHY",
    webinar: "https://chat.whatsapp.com/C3VK2U07e0f7xr3WqE5gbd",
    seminar: "https://chat.whatsapp.com/JJk2Oc7lRmuIgeq8b1QkzG",
    };

    if (jenis && linkWA[jenis]) {
      setWaLink(linkWA[jenis]);
      // Hilangkan query string dari URL
      setTimeout(() => {
          window.history.replaceState({}, "", "/terimakasih");
      }, 200); // kasih jeda 200ms
    } else {
      alert("Kamu belum mengisi pendaftaran manapun.");
      setWaLink("/pekan-it/");
    }
  }, []);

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
      <Terimakasih heading="Terima Kasih Sudah Mendaftar!" descripsion="Silahkan bergabung dengan grup WhatsApp berikut untuk info lebih lanjut. Semangat!" button="Klik Disini!" hrefLink={waLink} namaBidang="" />
      <TerimakasihSection />
    </>
  );
}
