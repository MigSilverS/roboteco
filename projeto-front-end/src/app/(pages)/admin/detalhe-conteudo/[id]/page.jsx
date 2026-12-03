"use client"

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import axios from "axios";
import Link from "next/link";

import SidebarPosLogin from "@/app/components/SidebarPosLogin/SidebarPosLogin";
import Titulo from "@/app/components/Titulo/Titulo";
import ProtegeRota from "@/app/components/ProtegeRota/ProtegeRota";
import styles from "./DetalhesConteudo.module.css";

import { FaPencilAlt } from "react-icons/fa";
import { FiXCircle } from "react-icons/fi";

const linksAdmin = [
    { label: "Painel Admin", href: "/admin/painel-admin" },
    { label: "Perfil", href: "/perfil" }
];

function formatarData(valor) {
    if (!valor) return "";

    const partes = String(valor).match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (!partes) return valor;

    const [, ano, mes, dia] = partes;
    return `${dia}/${mes}/${ano}`;
}

function statusCor(status) {
    if (status == "Publicado") {
        return "#9AF7A7"
    } else {
        return "#D3D3D3"
    }
}


export default function DetalhesConteudo() {
    const { id } = useParams();
    const [conteudo, setConteudo] = useState(null);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState("");

    useEffect(() => {

        async function buscarConteudo() {
            try {
                const resposta = await axios.get(
                    `http://localhost:8000/api/conteudos/${id}`
                );

                setConteudo(resposta.data);
                setErro("");

            } catch (error) {
                console.error("Erro ao buscar autor:", error);
                setErro("Erro ao carregar detalhes do autor.");

            } finally {
                setCarregando(false);
            }
        }

        if (id) {
            buscarConteudo();
        }

    }, [id]);


    return (
        <>
            <ProtegeRota tipoUsu={3}>
                <SidebarPosLogin perfil="admin" links={linksAdmin}>
                    <div className={styles.pagina}>
                        <Link href="/admin/painel-admin" className={styles.voltar}>
                            <span aria-hidden="true">←</span> Voltar para Painel Admin
                        </Link>

                        {carregando && <p role="status">Carregando conteúdo...</p>}
                        {erro && <p role="alert">{erro}</p>}

                        {conteudo && (
                            <>
                                <header className={styles.cabecalho}>
                                    <div>
                                        <div className={styles.metadados}>
                                            {conteudo.conStatus != null && conteudo.conStatus !== "" && (
                                                <span className={styles.status} style={{ backgroundColor: statusCor(conteudo.conStatus) }}>
                                                    {conteudo.conStatus}
                                                </span>
                                            )}

                                            <div className={styles.resumo}>
                                                {conteudo.categoria?.catDescricao && (
                                                    <span>{conteudo.categoria.catDescricao}</span>
                                                )}

                                                {conteudo.conNivel != null && conteudo.conNivel !== "" && (
                                                    <span>{conteudo.conNivel}</span>
                                                )}

                                                {conteudo.updated_at && (
                                                    <span>
                                                        Atualizado em{" "}
                                                        <time dateTime={conteudo.updated_at}>
                                                            {formatarData(conteudo.updated_at)}
                                                        </time>
                                                    </span>
                                                )}
                                            </div>
                                        </div>

                                        <Titulo titulo={conteudo.conTitulo} nivel={1} />
                                    </div>

                                    <div className={styles.acoes}>
                                        <button type="button" className={styles.botaoEscuro} style={{backgroundColor: "var(--blue)", color: "white"}} disabled>
                                            Editar aula <FaPencilAlt className="" size={15} />
                                        </button>
                                        <button type="button" className={styles.botao} style={{backgroundColor: "var(--red)", color: "white"}} disabled>
                                            Cancelar Aula <FiXCircle className="" size={15}  />
                                        </button>
                                    </div>
                                </header>

                                <div className={styles.grade}>
                                    <div className={styles.coluna}>
                                        <section className={styles.card}>
                                            <div className={styles.topoCard}>
                                                <h2>Vídeos em destaque</h2>
                                                <button type="button" className={styles.acaoTexto} disabled>
                                                    Adicionar vídeo
                                                </button>
                                            </div>

                                            <div className={styles.video} aria-hidden="true">
                                                <span className={styles.play} />
                                            </div>

                                            <div className={styles.miniaturas} aria-hidden="true">
                                                <div />
                                                <div />
                                            </div>
                                        </section>

                                        <section className={styles.card}>
                                            <div className={styles.topoCard}>
                                                <h2>Sobre esta aula</h2>
                                                <button type="button" className={styles.acaoTexto} disabled>
                                                    Editar descrição
                                                </button>
                                            </div>

                                            <div className={styles.descricao} />

                                            <p className="py-2">
                                                {conteudo.conDescricao}
                                            </p>

                                            <dl className={styles.ficha}>
                                                <div>
                                                    <dt>Trilha</dt>
                                                    <dd>{conteudo.categoria?.catDescricao}</dd>
                                                </div>
                                                <div>
                                                    <dt>Nível</dt>
                                                    <dd>{conteudo.conNivel}</dd>
                                                </div>
                                                <div>
                                                    <dt>Kit de robótica</dt>
                                                    <dd />
                                                </div>
                                            </dl>
                                        </section>
                                    </div>

                                    <div className={styles.coluna}>
                                        <section className={styles.card}>
                                            <div className={styles.topoCard}>
                                                <h2>Anexos</h2>
                                                <button type="button" className={styles.acaoTexto} disabled>
                                                    Anexar
                                                </button>
                                            </div>

                                            <div className={styles.espacoAnexos} />

                                            <div className={styles.rodapeAnexos}>
                                                <span>Total</span>
                                                <button type="button" className={styles.acaoTexto} disabled>
                                                    Baixar todos (.zip)
                                                </button>
                                            </div>
                                        </section>

                                        <section className={styles.card}>
                                            <div className={styles.topoCard}>
                                                <h2>Controle da aula</h2>
                                            </div>

                                            <dl className={styles.controle}>
                                                <div>
                                                    <dt>Criado em</dt>
                                                    <dd>{formatarData(conteudo.created_at)}</dd>
                                                </div>
                                                <div>
                                                    <dt>Publicado em</dt>
                                                    <dd>{formatarData(conteudo.created_at)}</dd>
                                                </div>
                                                <div>
                                                    <dt>Responsável</dt>
                                                   <dd>Id do admin</dd>
                                                </div>
                                                <div>
                                                    <dt>Acessos de alunos</dt>
                                                    <dd />
                                                </div>
                                                <div>
                                                    <dt>Dúvidas pendentes</dt>
                                                    <dd />
                                                </div>
                                            </dl>

                                            <button type="button" className={styles.botaoRascunho} disabled>
                                                Mover para rascunho
                                            </button>
                                        </section>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                </SidebarPosLogin>
            </ProtegeRota>
        </>
    )

}