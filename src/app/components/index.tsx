"use client";

import React from "react";
import { useElogio } from "./context";
import "./Elogio.css";
import Navbar from "./navbar/navbar";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function Elogios() {
  const { elogio } = useElogio();

  if (!elogio) return <div>Carregando...</div>;

  const imagens = elogio.imagens || [];

  return (
    <div className="background">
      <Navbar />
      <div className="elogio-container">
        <h2>Elogio do dia</h2>
        <p>{elogio.mensagem}</p>
        {imagens.length > 1 ? (
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={10}
            slidesPerView={1}
            pagination={{ clickable: true }}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            loop={true}
          >
            {imagens.map((img, idx) => (
              <SwiperSlide key={idx}>
                <img
                  src={typeof img === "string" ? img : img.src}
                  alt={`${elogio.tipo}-${idx}`}
                  className="imagem-elogio"
                />
              </SwiperSlide>
            ))}
          </Swiper>
        ) : imagens.length === 1 ? (
          <img
            src={typeof imagens[0] === "string" ? imagens[0] : imagens[0].src}
            alt={elogio.tipo}
            className="imagem-elogio"
          />
        ) : null}
        {elogio.musica && <audio src={elogio.musica} autoPlay controls loop />}
      </div>
    </div>
  );
}
