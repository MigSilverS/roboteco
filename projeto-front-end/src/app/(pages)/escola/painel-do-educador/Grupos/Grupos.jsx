import { useState } from "react";
import { FiChevronRight, FiMail, FiUser, FiUserPlus, FiUsers } from "react-icons/fi";
import Titulo from "@/app/components/Titulo/Titulo";
import styles from "../paineldoeducador.module.css";

function AlunosDoGrupo({ grupo, registrarConvite }) {
    const [mensagem, setMensagem] = useState(null);

    function convidarAluno(event) {
        event.preventDefault();

        const formulario = event.currentTarget;
        const email = new FormData(formulario).get("email").trim().toLowerCase();
        const alunoJaEstaNoGrupo = grupo.alunos.some((aluno) => aluno.usuEmail.toLowerCase() === email);

        if (alunoJaEstaNoGrupo || grupo.convites.includes(email)) {
            setMensagem({ classe: "text-danger", texto: "Esse e-mail já pertence a um aluno ou convite deste grupo." });
            return;
        }

        registrarConvite(email);
        formulario.reset();
        setMensagem({ classe: "text-success", texto: `Convite registrado para ${email}.` });
    }

    return (
        <div className={styles.painel}>
            <Titulo titulo={grupo.nome} nivel={2} estilo={{ fontSize: "1.5rem" }} />

            <div className={`${styles.fundoSuave} p-3 mt-3`}>
                <form className="row g-2 align-items-end" onSubmit={convidarAluno}>
                    <div className="col-12 col-sm">
                        <label className="form-label fw-semibold" htmlFor="educador-email-aluno">E-mail do aluno</label>
                        <input
                            className="form-control rounded-3"
                            id="educador-email-aluno"
                            name="email"
                            type="email"
                            placeholder="aluno@exemplo.com"
                            maxLength={100}
                            required
                            onChange={() => setMensagem(null)}
                        />
                    </div>
                    <div className="col-12 col-sm-auto">
                        <button className="btn btn-blue rounded-pill d-inline-flex align-items-center gap-2 fw-semibold px-3" type="submit">
                            <FiUserPlus size={18} aria-hidden="true" />
                            Convidar aluno
                        </button>
                    </div>
                </form>
                <div role="status">
                    {mensagem && <p className={`small fw-semibold text-break mt-2 ${mensagem.classe}`}>{mensagem.texto}</p>}
                </div>
            </div>

            <div className="mt-4">
                <Titulo titulo="Alunos e convites" nivel={3} estilo={{ fontSize: "1.15rem" }} />
                <ul className={`list-group list-group-flush mt-2 ${styles.lista}`}>
                    {grupo.alunos.map((aluno) => (
                        <li key={aluno.usuId} className="list-group-item d-flex flex-wrap align-items-center justify-content-between gap-2 py-3 px-0">
                            <div className="d-flex align-items-center gap-2">
                                <span className={styles.icone}><FiUser size={18} aria-hidden="true" /></span>
                                <div>
                                    <p className="fw-bold">{aluno.usuNome}</p>
                                    <p className="small text-body-secondary text-break">{aluno.usuEmail}</p>
                                </div>
                            </div>
                            <span className="badge rounded-pill text-success-emphasis bg-success-subtle px-3 py-2">No grupo</span>
                        </li>
                    ))}
                    {grupo.convites.map((email) => (
                        <li key={email} className="list-group-item d-flex flex-wrap align-items-center justify-content-between gap-2 py-3 px-0">
                            <div className="d-flex align-items-center gap-2">
                                <span className={styles.icone}><FiMail size={18} aria-hidden="true" /></span>
                                <p className="fw-semibold text-break">{email}</p>
                            </div>
                            <span className="badge rounded-pill text-warning-emphasis bg-warning-subtle px-3 py-2">Convite pendente</span>
                        </li>
                    ))}
                    {grupo.alunos.length === 0 && grupo.convites.length === 0 && (
                        <li className="list-group-item text-body-secondary py-3 px-0">O grupo ainda não tem alunos ou convites.</li>
                    )}
                </ul>
            </div>
        </div>
    );
}

export default function Grupos({ grupos, grupo, selecionarGrupo, registrarConvite }) {
    return (
        <div className="row g-3">
            <section className="col-12 col-xl-4" aria-label="Grupos da escola">
                <div className={styles.painel}>
                    <Titulo titulo="Seus grupos" nivel={2} estilo={{ fontSize: "1.4rem" }} />
                    <ul className={`list-unstyled d-grid gap-2 mb-0 mt-3 ${styles.listaGrupos}`}>
                        {grupos.map((item) => (
                            <li key={item.id}>
                                <button
                                    className={`btn ${styles.grupo} d-flex gap-2 align-items-center`}
                                    type="button"
                                    aria-pressed={item.id === grupo.id}
                                    onClick={() => selecionarGrupo(item.id)}
                                >
                                    <span className={styles.icone}><FiUsers size={20} aria-hidden="true" /></span>
                                    <span className="flex-grow-1">
                                        <strong className="d-block">{item.nome}</strong>
                                        <span className="small text-body-secondary">
                                            {item.alunos.length} {item.alunos.length === 1 ? "aluno" : "alunos"}
                                        </span>
                                    </span>
                                    <FiChevronRight size={18} aria-hidden="true" />
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>
            <section className="col-12 col-xl-8" aria-label={`Grupo ${grupo.nome}`}>
                <AlunosDoGrupo key={grupo.id} grupo={grupo} registrarConvite={registrarConvite} />
            </section>
        </div>
    );
}
