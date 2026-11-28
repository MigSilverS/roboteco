"use client";

import { useRef, useState } from "react";
import { FiBookOpen, FiClipboard, FiEdit3, FiUsers } from "react-icons/fi";
import SidebarPosLogin from "@/app/components/SidebarPosLogin/SidebarPosLogin";
import Titulo from "@/app/components/Titulo/Titulo";
import Texto from "@/app/components/Texto/Texto";
import { gruposIniciais, publicacoesIniciais } from "@/app/dados/educador";
import Atividades from "./Atividades/Atividades";
import Grupos from "./Grupos/Grupos";
import styles from "./paineldoeducador.module.css";

const abas = [
    { id: "grupos", titulo: "Grupos", Icone: FiUsers },
    { id: "atividades", titulo: "Atividades", Icone: FiClipboard }
];

export default function PainelDoEducador() {
    const [abaAtiva, setAbaAtiva] = useState("grupos");
    const [grupos, setGrupos] = useState(gruposIniciais);
    const [grupoId, setGrupoId] = useState(gruposIniciais[0].id);
    const [publicacoes, setPublicacoes] = useState(publicacoesIniciais);
    const botoesAbas = useRef([]);

    const grupo = grupos.find((item) => item.id === grupoId);
    const totalAlunos = grupos.reduce((total, item) => total + item.alunos.length, 0);
    const totalACorrigir = publicacoes.flatMap((item) => item.entregas)
        .filter((entrega) => entrega.nota === null).length;

    const resumo = [
        { titulo: "Alunos nos grupos", quantidade: totalAlunos, Icone: FiUsers },
        { titulo: "Publicações", quantidade: publicacoes.length, Icone: FiBookOpen },
        { titulo: "Entregas a corrigir", quantidade: totalACorrigir, Icone: FiEdit3, pendente: true }
    ];

    function navegarAbas(event, indice) {
        const destinos = {
            ArrowLeft: (indice + abas.length - 1) % abas.length,
            ArrowRight: (indice + 1) % abas.length,
            Home: 0,
            End: abas.length - 1
        };
        const destino = destinos[event.key];

        if (destino === undefined) {
            return;
        }

        event.preventDefault();
        setAbaAtiva(abas[destino].id);
        botoesAbas.current[destino]?.focus();
    }

    function registrarConvite(email) {
        setGrupos((atuais) => atuais.map((item) =>
            item.id === grupoId ? { ...item, convites: [...item.convites, email] } : item
        ));
    }

    function publicarMaterial(materialId) {
        const publicadaEm = new Date().toISOString();

        setPublicacoes((atuais) => [{
            id: `publicacao-${atuais.length + 1}`,
            grupoId,
            materialId,
            publicadaEm,
            entregas: []
        }, ...atuais]);
    }

    function salvarCorrecao(publicacaoId, usuId, correcao) {
        setPublicacoes((atuais) => atuais.map((publicacao) => {
            if (publicacao.id !== publicacaoId) {
                return publicacao;
            }

            return {
                ...publicacao,
                entregas: publicacao.entregas.map((entrega) =>
                    entrega.usuId === usuId ? { ...entrega, ...correcao } : entrega
                )
            };
        }));
    }

    return (
        <SidebarPosLogin perfil="escola">
            <div className={styles.container}>
                <header className={`${styles.hero} shadow-sm mb-4`}>
                    <Titulo titulo="Painel do Educador" nivel={1} />
                    <Texto
                        texto="Organize seus grupos, publique atividades e acompanhe as entregas."
                        classe={`${styles.heroTexto} mt-2`}
                    />
                    <p className={`${styles.heroTexto} small mt-3`}>Dados de demonstração</p>
                </header>

                <div className="row g-3 mb-4">
                    {resumo.map(({ titulo, quantidade, Icone, pendente }) => (
                        <div key={titulo} className="col-4">
                            <div className={`${styles.painel} ${styles.cartaoMetrica} h-100 d-flex justify-content-between align-items-center gap-2`}>
                                <div>
                                    <p className="small fw-semibold mb-2">{titulo}</p>
                                    <strong className={styles.metrica}>{quantidade}</strong>
                                </div>
                                <span className={`${styles.icone} ${pendente ? styles.iconePendente : ""}`}>
                                    <Icone size={20} aria-hidden="true" />
                                </span>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="d-flex gap-2 mb-3" role="tablist" aria-label="Painel do educador">
                    {abas.map(({ id, titulo, Icone }, indice) => (
                        <button
                            key={id}
                            ref={(botao) => { botoesAbas.current[indice] = botao; }}
                            id={`aba-educador-${id}`}
                            className={`btn ${styles.aba}`}
                            type="button"
                            role="tab"
                            aria-selected={abaAtiva === id}
                            aria-controls={`painel-educador-${id}`}
                            tabIndex={abaAtiva === id ? 0 : -1}
                            onClick={() => setAbaAtiva(id)}
                            onKeyDown={(event) => navegarAbas(event, indice)}
                        >
                            <Icone size={18} aria-hidden="true" />
                            {titulo}
                        </button>
                    ))}
                </div>

                <div
                    id="painel-educador-grupos"
                    role="tabpanel"
                    aria-labelledby="aba-educador-grupos"
                    hidden={abaAtiva !== "grupos"}
                >
                    <Grupos
                        grupos={grupos}
                        grupo={grupo}
                        selecionarGrupo={setGrupoId}
                        registrarConvite={registrarConvite}
                    />
                </div>

                <div
                    id="painel-educador-atividades"
                    role="tabpanel"
                    aria-labelledby="aba-educador-atividades"
                    hidden={abaAtiva !== "atividades"}
                >
                    <Atividades
                        grupos={grupos}
                        grupo={grupo}
                        selecionarGrupo={setGrupoId}
                        publicacoes={publicacoes}
                        publicarMaterial={publicarMaterial}
                        salvarCorrecao={salvarCorrecao}
                    />
                </div>
            </div>
        </SidebarPosLogin>
    );
}
