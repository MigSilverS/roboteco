import { useState } from "react";
import { FiBookOpen, FiChevronDown, FiChevronUp, FiClipboard, FiSend } from "react-icons/fi";
import Titulo from "@/app/components/Titulo/Titulo";
import { materiaisEducador } from "@/app/dados/educador";
import CorrigirEntrega from "./CorrigirEntrega";
import styles from "../paineldoeducador.module.css";

const materiaisPorId = new Map(materiaisEducador.map((material) => [material.id, material]));
const tiposMaterial = [
    { tipo: "Atividade", rotulo: "Atividades" },
    { tipo: "Conteúdo", rotulo: "Conteúdos" }
];

const formatoData = new Intl.DateTimeFormat("pt-BR", { timeZone: "America/Sao_Paulo" });

function Entregas({ publicacao, grupo, material, selecionarEntrega }) {
    if (publicacao.entregas.length === 0) {
        return <p className="small text-body-secondary">Nenhum aluno entregou esta atividade ainda.</p>;
    }

    return (
        <ul className="list-unstyled mb-0">
            {publicacao.entregas.map((entrega) => {
                const aluno = grupo.alunos.find((item) => item.usuId === entrega.usuId);
                const nomeAluno = aluno?.usuNome ?? "Aluno";
                const estaCorrigida = entrega.nota !== null;

                return (
                    <li key={entrega.usuId} className="py-3 border-bottom">
                        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2">
                            <div>
                                <p className="fw-bold">{nomeAluno}</p>
                                <p className="small text-body-secondary">
                                    Enviada em <time dateTime={entrega.enviadaEm}>{formatoData.format(new Date(entrega.enviadaEm))}</time>
                                </p>
                            </div>

                            {estaCorrigida ? (
                                <div className="d-flex flex-wrap align-items-center gap-2">
                                    <span className="badge rounded-pill text-success-emphasis bg-success-subtle px-3 py-2">Corrigida</span>
                                    <span className="small fw-semibold">Nota {entrega.nota.toLocaleString("pt-BR")} de 10</span>
                                </div>
                            ) : (
                                <div className="d-flex flex-wrap align-items-center gap-2">
                                    <span className="badge rounded-pill text-warning-emphasis bg-warning-subtle px-3 py-2">A corrigir</span>
                                    <button
                                        className="btn btn-blue btn-sm rounded-pill fw-semibold px-3"
                                        type="button"
                                        aria-label={`Corrigir entrega de ${nomeAluno}`}
                                        onClick={() => selecionarEntrega({ publicacaoId: publicacao.id, material, entrega, nomeAluno })}
                                    >
                                        Corrigir
                                    </button>
                                </div>
                            )}
                        </div>
                        {entrega.devolutiva && <p className="small text-body-secondary mt-2">{entrega.devolutiva}</p>}
                    </li>
                );
            })}
        </ul>
    );
}

function Publicacao({ publicacao, grupo, aberta, alternarEntregas, selecionarEntrega }) {
    const material = materiaisPorId.get(publicacao.materialId);
    const ehAtividade = material.tipo === "Atividade";
    const Icone = ehAtividade ? FiClipboard : FiBookOpen;
    const IconeEntregas = aberta ? FiChevronUp : FiChevronDown;
    const quantidadeEntregas = publicacao.entregas.length;
    const totalACorrigir = publicacao.entregas.filter((entrega) => entrega.nota === null).length;
    const idEntregas = `entregas-${publicacao.id}`;

    return (
        <li className="list-group-item px-0 py-3">
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
                <div className="d-flex align-items-start gap-3">
                    <span className={styles.icone}><Icone size={20} aria-hidden="true" /></span>
                    <div>
                        <p className="small text-body-secondary">{material.tipo} · {material.categoria}</p>
                        <Titulo titulo={material.titulo} nivel={3} estilo={{ fontSize: "1.1rem" }} />
                        <p className="small text-body-secondary">
                            {grupo.nome} · <time dateTime={publicacao.publicadaEm}>{formatoData.format(new Date(publicacao.publicadaEm))}</time>
                        </p>
                    </div>
                </div>

                {ehAtividade && (
                    <div className="d-flex flex-wrap align-items-center gap-2">
                        <span className="small text-body-secondary">
                            {quantidadeEntregas} {quantidadeEntregas === 1 ? "entrega" : "entregas"}
                        </span>
                        {totalACorrigir > 0 && (
                            <span className="badge rounded-pill text-warning-emphasis bg-warning-subtle px-3 py-2">{totalACorrigir} a corrigir</span>
                        )}
                        <button
                            className="btn btn-outline-secondary btn-sm rounded-pill d-inline-flex align-items-center gap-1 fw-semibold px-3"
                            type="button"
                            aria-expanded={aberta}
                            aria-controls={idEntregas}
                            onClick={alternarEntregas}
                        >
                            {aberta ? "Ocultar entregas" : "Ver entregas"}
                            <IconeEntregas size={16} aria-hidden="true" />
                        </button>
                    </div>
                )}
            </div>

            {ehAtividade && (
                <div className={`${styles.fundoSuave} p-3 mt-3`} id={idEntregas} hidden={!aberta}>
                    <h4 className="h6 fw-bold mb-0">Entregas dos alunos</h4>
                    <Entregas
                        publicacao={publicacao}
                        grupo={grupo}
                        material={material}
                        selecionarEntrega={selecionarEntrega}
                    />
                </div>
            )}
        </li>
    );
}

export default function Atividades({ grupos, grupo, selecionarGrupo, publicacoes, publicarMaterial, salvarCorrecao }) {
    const [materialId, setMaterialId] = useState("");
    const [mensagem, setMensagem] = useState("");
    const [publicacaoAberta, setPublicacaoAberta] = useState(publicacoes[0]?.id ?? null);
    const [correcao, setCorrecao] = useState(null);
    const material = materiaisPorId.get(materialId);

    function publicar(event) {
        event.preventDefault();

        publicarMaterial(materialId);
        setMensagem(`Publicação adicionada ao grupo ${grupo.nome}.`);
        setMaterialId("");
    }

    function finalizarCorrecao(publicacaoId, usuId, dados) {
        salvarCorrecao(publicacaoId, usuId, dados);
        setCorrecao(null);
    }

    return (
        <div className="d-flex flex-column gap-3">
            <section className={styles.painel} aria-label="Publicar para um grupo">
                <Titulo titulo="Publicar para um grupo" nivel={2} estilo={{ fontSize: "1.4rem" }} />
                <form className="row g-3 align-items-end mt-1" onSubmit={publicar}>
                    <div className="col-12 col-lg">
                        <label className="form-label fw-semibold" htmlFor="educador-material">Atividade ou conteúdo</label>
                        <select
                            id="educador-material"
                            className="form-select rounded-3"
                            value={materialId}
                            required
                            onChange={(event) => {
                                setMaterialId(event.target.value);
                                setMensagem("");
                            }}
                        >
                            <option value="" disabled>Selecione no catálogo</option>
                            {tiposMaterial.map(({ tipo, rotulo }) => (
                                <optgroup key={tipo} label={rotulo}>
                                    {materiaisEducador.filter((item) => item.tipo === tipo).map((item) => (
                                        <option key={item.id} value={item.id}>{item.titulo} · {item.categoria}</option>
                                    ))}
                                </optgroup>
                            ))}
                        </select>
                    </div>
                    <div className="col-12 col-sm col-lg-3">
                        <label className="form-label fw-semibold" htmlFor="educador-grupo-publicacao">Grupo</label>
                        <select
                            id="educador-grupo-publicacao"
                            className="form-select rounded-3"
                            value={grupo.id}
                            onChange={(event) => selecionarGrupo(event.target.value)}
                        >
                            {grupos.map((item) => <option key={item.id} value={item.id}>{item.nome}</option>)}
                        </select>
                    </div>
                    <div className="col-12 col-sm-auto">
                        <button className="btn btn-blue rounded-pill d-inline-flex align-items-center gap-2 fw-semibold px-4" type="submit">
                            <FiSend size={17} aria-hidden="true" />
                            Publicar
                        </button>
                    </div>
                </form>
                {material && <p className={`${styles.fundoSuave} small text-body-secondary px-3 py-2 mt-3`}>{material.descricao}</p>}
                <div role="status">
                    {mensagem && <p className="small fw-semibold text-success mt-3">{mensagem}</p>}
                </div>
            </section>

            <section className={styles.painel} aria-label="Histórico de publicações">
                <Titulo titulo="Histórico de publicações" nivel={2} estilo={{ fontSize: "1.4rem" }} />
                {publicacoes.length > 0 ? (
                    <ul className={`list-group list-group-flush mt-2 ${styles.lista}`}>
                        {publicacoes.map((publicacao) => (
                            <Publicacao
                                key={publicacao.id}
                                publicacao={publicacao}
                                grupo={grupos.find((item) => item.id === publicacao.grupoId)}
                                aberta={publicacaoAberta === publicacao.id}
                                alternarEntregas={() => setPublicacaoAberta((atual) => atual === publicacao.id ? null : publicacao.id)}
                                selecionarEntrega={setCorrecao}
                            />
                        ))}
                    </ul>
                ) : (
                    <p className="text-body-secondary mt-3">Ainda não há publicações.</p>
                )}
            </section>

            {correcao && (
                <CorrigirEntrega correcao={correcao} fechar={() => setCorrecao(null)} salvar={finalizarCorrecao} />
            )}
        </div>
    );
}
