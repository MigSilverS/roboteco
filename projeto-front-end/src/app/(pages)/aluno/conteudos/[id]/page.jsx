"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { FiArrowLeft, FiBookOpen, FiCheckCircle, FiClock, FiPaperclip, FiFileText } from "react-icons/fi";
import SidebarPosLogin from "@/app/components/SidebarPosLogin/SidebarPosLogin";
import Footer from "@/app/components/Footer/Footer";
import Botao from "@/app/components/Botoes/Botao/Botao";
import axios from "axios";
import styles from "./conteudo.module.css";

export default function Conteudo({ params }) {
    const { id } = use(params);
    const [arquivos, setArquivos] = useState([]);
    const [conteudo, setConteudo] = useState(null);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState("");

    useEffect(() => {
        async function buscarConteudo() {
            try {
                setCarregando(true);
                setErro("");

                const resposta = await axios.get(`http://localhost:8000/api/conteudos/${id}`);
                setConteudo(resposta.data ?? null);
            } catch (error) {
                if (error.response?.status === 404) {
                    setErro("Conteúdo não encontrado.");
                } else {
                    setErro(error.response?.data?.message ?? "Não foi possível carregar o conteúdo.");
                }
            } finally {
                setCarregando(false);
            }
        }

        if (id) {
            buscarConteudo();
        }
    }, [id]);

    if (carregando) {
        return (
            <SidebarPosLogin perfil="aluno">
                <div className={styles.container}>
                    <p>Carregando conteúdo...</p>
                </div>
                <Footer />
            </SidebarPosLogin>
        );
    }

    if (erro || !conteudo) {
        return (
            <SidebarPosLogin perfil="aluno">
                <div className={styles.container}>
                    <Link href="/aluno/conteudos" className={styles.voltar}>
                        <FiArrowLeft aria-hidden="true" /> Voltar para conteúdos
                    </Link>
                    <div className="alert alert-danger mt-3">{erro || "Conteúdo não encontrado."}</div>
                </div>
                <Footer />
            </SidebarPosLogin>
        );
    }

    return (
        <SidebarPosLogin perfil="aluno">
            <div className={styles.container}>
                <Link href="/aluno/conteudos" className={styles.voltar}>
                    <FiArrowLeft aria-hidden="true" /> Voltar para conteúdos
                </Link>

                <header className={styles.cabecalho}>
                    <span className={styles.categoria}>{conteudo.categoria?.catDescricao ?? "Sem categoria"} · {conteudo.conNivel ?? "Geral"}</span>
                    <h1>{conteudo.conTitulo}</h1>
                    <p>{conteudo.conDescricao}</p>
                    <div className={styles.metadados}>
                        <span><FiClock aria-hidden="true" /> Leitura guiada</span>
                        <span><FiBookOpen aria-hidden="true" /> Texto e prática</span>
                    </div>
                </header>

                <div className={styles.layout}>
                    <article className={styles.aula} aria-label="Material da aula">
                        <section id="etapa-1" className={styles.secao}>
                            <span className={styles.numero}>01</span>
                            <h2>Explicação da aula</h2>
                            <p>{conteudo.conDescricao}</p>
                        </section>

                        <section id="atividade" className={styles.atividade}>
                            <span className={styles.categoria}>Sua vez de criar</span>
                            <h2>Prática da aula</h2>
                            <p>Use esse conteúdo como base e envie sua atividade para correção.</p>
                            <ol>
                                <li>Leia o conteúdo completo.</li>
                                <li>Prepare sua resposta ou material prático.</li>
                                <li>Anexe os arquivos abaixo para avaliação.</li>
                            </ol>
                            <p className="fw-bold">O que você aprendeu com este conteúdo?</p>
                            <div className={styles.anexo}>
                                <label htmlFor="anexo-atividade" className={styles.anexoTitulo}>
                                    <FiPaperclip aria-hidden="true" /> Anexar atividade
                                </label>
                                <p>Selecione os arquivos da sua atividade (PDF, imagens ou documentos).</p>
                                <input
                                    id="anexo-atividade"
                                    type="file"
                                    accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
                                    multiple
                                    className={styles.anexoInput}
                                    onChange={(event) => setArquivos(Array.from(event.target.files || []))}
                                />
                                {arquivos.length > 0 && (
                                    <ul className={styles.listaAnexos} aria-live="polite">
                                        {arquivos.map((arquivo, indice) => (
                                            <li key={`${arquivo.name}-${indice}`}>
                                                <FiFileText aria-hidden="true" /> {arquivo.name}
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        </section>
                    </article>

                    <aside className={styles.resumo} aria-label="Guia do conteúdo">
                        <section className={styles.cartao}>
                            <h2>O que você vai aprender</h2>
                            <ul className={styles.objetivos}>
                                <li><FiCheckCircle aria-hidden="true" /><span>Entender os conceitos principais da aula.</span></li>
                                <li><FiCheckCircle aria-hidden="true" /><span>Aplicar o conteúdo em uma atividade prática.</span></li>
                                <li><FiCheckCircle aria-hidden="true" /><span>Registrar e enviar sua produção para avaliação.</span></li>
                            </ul>
                            <hr />
                            <nav aria-label="Nesta aula">
                                <h3>Nesta aula</h3>
                                <a href="#etapa-1">1. Explicação da aula</a>
                                <a href="#atividade">2. Hora de praticar</a>
                            </nav>
                        </section>
                        <section className={styles.lembrete}>
                            <h2>Guarde essa ideia!</h2>
                            <p>Todo projeto evolui com testes e melhoria contínua. Revise e tente novamente sempre que necessário.</p>
                        </section>
                    </aside>
                </div>

                <div className={styles.acoes}>
                    <Botao href="/aluno/conteudos" classe="btn-light" icon={<FiArrowLeft aria-hidden="true" />} texto="Todos os conteúdos" />
                    <Botao href="/aluno/conteudos" classe="btn-blue" icon={<FiCheckCircle aria-hidden="true" />} texto="Finalizar Aula" />
                </div>
            </div>
            <Footer />
        </SidebarPosLogin>
    );
}
