"use client";

import {
  useContext,
  useEffect,
  useState,
  ReactNode,
  createContext,
} from "react";
import linda from "../../../public/test/linda.png";
import { StaticImageData } from "next/image";
import linda1 from "../../../public/test/linda1.png";
import linda2 from "../../../public/test/linda2.png";
import linda3 from "../../../public/test/linda3.png";
import linda4 from "../../../public/test/linda4.png";
import smile from "../../../public/test/smile.jpg";
import sorriso from "../../../public/test/sorriso.png";
import sorriso2 from "../../../public/test/sorriso2.png";
import trab from "../../../public/test/trab.jpg";
import traba from "../../../public/test/traba.png";
import trabalho from "../../../public/test/trabalho.png";
import jogo from "../../../public/test/jogo.png";
import estagio from "../../../public/test/estagio.png";
import estagio2 from "../../../public/test/estagio2.png";
import conversa from "../../../public/test/conversa.png";
import trabalho3 from "../../../public/test/trabalho3.jpg";
import trabalho2 from "../../../public/test/trabalho2.jpg";
import conversas from "../../../public/test/conversas.png";
import smile3 from "../../../public/test/smile3.jpg";
import teamo from "../../../public/test/teamo.jpg";
import sorriso3 from "../../../public/test/sorriso3.jpg";
import nova from "../../../public/test/nova.png";
import recente from "../../../public/test/recente.png";
import rsrsrs from "../../../public/test/rsrs.jpg";
import apresentation from "../../../public/test/apresent.jpg";
import juntos from "../../../public/test/juntos.jpg";

type TipoElogio = "beleza" | "inteligencia" | "motivacional" | "engraçado";

type Elogio = {
  mensagem: string;
  tipo: TipoElogio;
  imagens?: (string | StaticImageData)[];
  musica?: string;
};

type ElogioContextType = {
  elogio: Elogio | null;
  atualizarElogio: (tipo?: TipoElogio) => void;
};

const ElogioContext = createContext<ElogioContextType | undefined>(undefined);

const elogios: Elogio[] = [
  {
    mensagem:
      "Sempre que você se colocar pra baixo achando que não está fazendo nada, lembre de tudo que fez, tudo que estudou, todas as noites que ficou acordada, e quantas vezes fiquei reclamando que você demorava pra me responder porque estava estudando igual a uma condenada. Você é uma das minhas maiores inspirações e eu te amo mais que tudo.",
    tipo: "motivacional",
    imagens: [conversas, estagio, estagio2],
    musica: "/musicas/oceano.mp3",
  },
  {
    mensagem:
      "Eu sei que nem sempre você se acha bonita, óbvio, mas também é óbvio que você precisa usar óculos, porque olha que mulher mais linda você é! Sou completamente derretido, louco e apaixonado por você.",
    tipo: "beleza",
    imagens: [linda, linda1, linda2],
    musica: "/musicas/young-and-beautiful.mp3",
  },
  {
    mensagem:
      "Você sempre se esforça. Sei quanto você se dedica e faz o seu melhor. Sei que, como profissional, você é foda pra caralho, se dedica muito e é incrível.",
    tipo: "motivacional",
    imagens: [trab, apresentation],
    musica: "/musicas/young-and-beautiful.mp3",
  },
  {
    mensagem:
      "Sei como é difícil se colocar pra cima. Sei que às vezes você odeia isso em mim, mas como não vou tentar animar a pessoa que tem o sorriso mais lindo? Não quero deixar as coisas acabarem com o brilho que você transmite e que ilumina meu dia. Você é o meu sol.",
    tipo: "motivacional",
    imagens: [linda4],
    musica: "/musicas/fullgas-marina-lima.mp3",
  },
  {
    mensagem:
      "Sou apaixonado pelo seu sorriso, ele me faz desejar viver todos os dias só para poder olhar para ele.",
    tipo: "beleza",
    imagens: [smile, sorriso, sorriso2],
    musica: "/musicas/billie-eilish-ocean-eyes.mp3",
  },
  {
    mensagem:
      "Eu gostaria de me perder nos seus olhos. Sempre lembro de você me olhando agachada no sofá, com esses olhos lindos que você tem, me lembrando de quanto tenho sorte de ter você e seu amor na minha vida.",
    tipo: "beleza",
    imagens: [linda3, sorriso3],
    musica: "/musicas/no-tears-left-to-cry.mp3",
  },
  {
    mensagem:
      "Você é a pessoa mais dedicada que eu conheço. Você me inspira a ser melhor a cada dia, me faz querer ser 10% do que você é. Eu te amo mais que tudo.",
    tipo: "motivacional",
    imagens: [traba],
    musica: "musicas/lana-del-rey-ride.mp3",
  },
  {
    mensagem:
      "Talvez eu não fale muito, mas eu amo sua voz. Amo como ela é meiga e calma, mas também amo vê-la animada com algo, sendo dengosa, ou até sonolenta, quando fica ainda mais fofa. Até quando está brava fica bonita — pena que não gosto de vê-la assim, né?",
    tipo: "beleza",
    imagens: [smile3],
    musica: "/musicas/everything-i-wanted.mp3",
  },
  {
    mensagem:
      "Nunca sei como você tem paciência de sempre se demonstrar disposta a ajudar os outros. Você precisa aprender a dizer não, mas admiro muito o quão gentil e prestativa você é, o quanto é carinhosa com suas pacientes e com todas as pessoas da sua vida.",
    tipo: "motivacional",
    imagens: [trabalho],
    musica: "/musicas/djavan-se.mp3",
  },
  {
    mensagem:
      "Eu amo como você sempre demonstra na sua voz o quanto ama o seu trabalho, o quanto se dedica a ele, como conta com paixão sobre o seu dia, sempre pensando em melhorar, aprender e crescer, mesmo em situações nem sempre perfeitas.",
    tipo: "inteligencia",
    imagens: [trabalho3],
    musica: "/musicas/beijaflor-cazuza.mp3",
  },
  {
    mensagem:
      "Eu me divirto te irritando e provocando. Adoro brincar contigo, adoro te irritar, adoro quando você tenta devolver. Amo nossa dinâmica, amo como é divertido estar contigo, e odeio como o tempo parece voar de maneira bizarra — mas sei que isso acontece porque sua companhia é a melhor do mundo.",
    tipo: "inteligencia",
    imagens: [rsrsrs],
    musica: "/musicas/billie-eilish-bad-guy.mp3",
  },
  {
    mensagem:
      "Você é a melhor coisa que aconteceu na minha vida. Sou feliz por ter você todos os dias, por acordar e dormir pensando em você, por sonhar com o futuro que teremos juntos e saber que tenho você ao meu lado.",
    tipo: "inteligencia",
    imagens: [juntos],
    musica: "musicas/die-for-you.mp3",
  },
  {
    mensagem:
      "Acho engraçado quando penso em como nos conhecemos, como tudo aconteceu, e como você apareceu na minha vida. Quem diria que eu iria me apaixonar por você por causa de um jogo de Naruto? Bizarro como a vida é, né? Mas sou muito grato por ter você na minha vida.",
    tipo: "inteligencia",
    imagens: [jogo],
    musica: "musicas/sign.mp3",
  },
  {
    mensagem:
      "Eu amo acompanhar a mulher incrível que você se tornou, que era louca pra sair de casa, que cogitava trabalhar na farmácia para ter seu dinheirinho, mas que se dedicou tanto para chegar onde chegou. Me orgulho muito de você e nunca esqueça disso, você é foda pra caralho, meu amor.",
    tipo: "inteligencia",
    imagens: [nova, recente],
    musica: "zizi-possi.mp3",
  },
  {
    mensagem:
      "Eu amo como você é inteligente, dedicada, esforçada, focada, determinada, carinhosa, gentil, prestativa, linda e maravilhosa. Eu te amo mais que tudo.",
    tipo: "inteligencia",
    imagens: [trabalho2],
    musica: "musicas/ariana-grande-into-you.mp3",
  },
  {
    mensagem:
      "Sou apaixonado por você, pelos seus olhos, pelo seu cheiro, pela sua companhia, pelos momentos em que você fica tímida, pelos momentos engraçados (cagona), sou apaixonado por cada detalhe seu.",
    tipo: "beleza",
    imagens: [teamo],
    musica: "/musicas/cazuza-exagerado.mp3",
  },
];

function gerarElogio(tipo?: TipoElogio): Elogio {
  const lista = tipo ? elogios.filter((e) => e.tipo === tipo) : elogios;

  if (lista.length === 0) {
    throw new Error(`Nenhum elogio disponível para o tipo ${tipo}`);
  }

  const randomIndex = Math.floor(Math.random() * lista.length);
  return lista[randomIndex];
}

export const ElogioProvider = ({ children }: { children: ReactNode }) => {
  const [elogio, setElogio] = useState<Elogio | null>(null);

  useEffect(() => {
    const hoje = new Date().toDateString();
    const salvo = localStorage.getItem("elogio-dia");

    if (salvo) {
      const { data, mensagem, tipo } = JSON.parse(salvo);

      if (data === hoje) {
        setElogio({ mensagem, tipo });
        return;
      }
    }

    const novoElogio = gerarElogio();
    setElogio(novoElogio);
    localStorage.setItem(
      "elogio-dia",
      JSON.stringify({ data: hoje, ...novoElogio })
    );
  }, []);

  function atualizarElogio(tipo?: TipoElogio) {
    const hoje = new Date().toDateString();
    const novoElogio = gerarElogio(tipo);
    setElogio(novoElogio);
    localStorage.setItem(
      "elogio-dia",
      JSON.stringify({ data: hoje, ...novoElogio })
    );
  }

  return (
    <ElogioContext.Provider value={{ elogio, atualizarElogio }}>
      {children}
    </ElogioContext.Provider>
  );
};
export function useElogio() {
  const context = useContext(ElogioContext);
  if (!context) {
    throw new Error("useElogio deve ser usado dentro de ElogioProvider");
  }
  return context;
}
