import { Fragment } from "react";

import { Icone } from "@/components/Icone";
import type { BlocoDoTipo } from "@/types/aulaIngles";
import { useNarracaoAula } from "./contextoAula";
import { ImagemAula } from "./ImagemAula";
import { Rico } from "./Rico";
import estilos from "./Transcricao.module.css";

/** Texto do áudio com balões de tradução e fotos; o jogador toca a conversa com vozes sintéticas, falante por falante. */
export function Transcricao({ bloco }: { bloco: BlocoDoTipo<"transcricao"> }) {
  const { dialogo, suportado } = useNarracaoAula();
  const { player } = bloco;
  return (
    <div>
      <div className={estilos.player}>
        <div className={estilos.linha}>
          <div>
            <span className={estilos.selo}>{player.etiqueta}</span>
            <h3 className={estilos.playerTitulo}>{player.titulo}</h3>
            <p className={estilos.playerTexto}>{player.texto}</p>
          </div>
          <div className={estilos.botoes}>
            <button type="button" className={estilos.tocar} disabled={!suportado} onClick={() => dialogo.tocar(player.roteiro)}>
              <Icone nome="som" tamanho={17} />
              <span>{player.rotuloTocar}</span>
            </button>
            {dialogo.tocando && (
              <button type="button" className={estilos.parar} onClick={dialogo.parar}>
                <Icone nome="parar" tamanho={16} />
                <span>{player.rotuloParar}</span>
              </button>
            )}
          </div>
        </div>
        {dialogo.tocando && (
          <p className={estilos.status} role="status">
            <span className={estilos.ponto} aria-hidden="true" />
            <span>{dialogo.rotuloAtual ? `${player.rotuloFalando} ${dialogo.rotuloAtual}` : player.rotuloInicio}</span>
          </p>
        )}
      </div>

      <article className={estilos.texto}>
        <header className={estilos.cabeca}>
          <h3 className={estilos.titulo}>{bloco.titulo}</h3>
          <span className={estilos.dica}>{bloco.dica}</span>
        </header>
        {bloco.imagens
          .filter((imagem) => imagem.depoisDaFala < 0)
          .map((imagem) => (
            <figure key={imagem.src} className={estilos.figura}>
              <ImagemAula src={imagem.src} alt={imagem.alt} reserva={imagem.alt} alta />
              <figcaption className={estilos.legenda}>{imagem.legenda}</figcaption>
            </figure>
          ))}
        {bloco.falas.map((fala, i) => (
          <Fragment key={i}>
            <p className={estilos.fala}>
              <strong className={estilos.quem}>{fala.quem}:</strong> <Rico texto={fala.texto} />
            </p>
            {bloco.imagens
              .filter((imagem) => imagem.depoisDaFala === i)
              .map((imagem) => (
                <figure key={imagem.src} className={estilos.figura}>
                  <ImagemAula src={imagem.src} alt={imagem.alt} reserva={imagem.alt} alta />
                  <figcaption className={estilos.legenda}>
                    {imagem.legenda}
                    {imagem.fonte && (
                      <>
                        {" "}
                        <a href={imagem.fonte.url} target="_blank" rel="noopener noreferrer">
                          {imagem.fonte.texto}
                        </a>
                      </>
                    )}
                  </figcaption>
                </figure>
              ))}
          </Fragment>
        ))}
      </article>
    </div>
  );
}
