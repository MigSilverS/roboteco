import Footer from "@/app/components/Footer/Footer";
import SidebarPosLogin from "@/app/components/SidebarPosLogin/SidebarPosLogin";
import styles from "./paineldoaluno.module.css"
import Texto from "@/app/components/Texto/Texto";
import Titulo from "@/app/components/Titulo/Titulo";
import Nivel from "@/app/components/Nivel/Nivel";
import Xp from "@/app/components/Xp/Xp";
import CardInfo from "@/app/components/Cards/CardInfo/CardInfo";
import Botao from "@/app/components/Botoes/Botao/Botao";
import ProtegeRota from "@/app/components/ProtegeRota/ProtegeRota"
import { CiMedal } from "react-icons/ci";
import { IoBookOutline } from "react-icons/io5";
import { GiMechanicalArm } from "react-icons/gi";
import { MdOutlineFactCheck } from "react-icons/md";
import { FiPlay, FiCheckCircle, FiCode, FiCpu, FiZap, FiArrowRight } from "react-icons/fi";

const icons = {
    fire: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="var(--color-primary)" className="size-6" width={20} height={20}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0 1 12 21 8.25 8.25 0 0 1 6.038 7.047 8.287 8.287 0 0 0 9 9.601a8.983 8.983 0 0 1 3.361-6.867 8.21 8.21 0 0 0 3 2.48Z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 18a3.75 3.75 0 0 0 .495-7.468 5.99 5.99 0 0 0-1.925 3.547 5.975 5.975 0 0 1-2.133-1.001A3.75 3.75 0 0 0 12 18Z" />
        </svg>
    ),
    medal: (
        <CiMedal size={30} color="var(--color-primary)" />
    ),
    trophy: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="var(--color-primary)" className="size-6" width={50} height={50}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 0 1 3 3h-15a3 3 0 0 1 3-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 0 1-.982-3.172M9.497 14.25a7.454 7.454 0 0 0 .981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 0 0 7.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 0 0 2.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 0 1 2.916.52 6.003 6.003 0 0 1-5.395 4.972m0 0a6.726 6.726 0 0 1-2.749 1.35m0 0a6.772 6.772 0 0 1-3.044 0" />
        </svg>
    ),
    book: (
        <IoBookOutline size={40} />
    ),
    arm: (
        <GiMechanicalArm size={40} />
    ),
    bookcheck: (
        <MdOutlineFactCheck size={40} />
    )
};

const conquistasRecentes = [
    {
        titulo: "Primeiro Circuito",
        descricao: "Conectou o primeiro LED sem qualquer nenhum resistor!",
        status: "Conquistado há 2 dias",
        icone: <FiZap size={28} />,
        cor: "#def7f2",
        iconColor: "#21a179",
    },
    {
        titulo: "Domador de Algoritmos",
        descricao: "Criou uma estrutura de repetição condicional perfeita.",
        status: "Conquistado há 5 dias",
        icone: <FiCode size={28} />,
        cor: "#dfeaff",
        iconColor: "#1d4ed8",
    },
    {
        titulo: "Construtor Autônomo",
        descricao: "Montou o chassi motorizado completo sem ajuda!",
        status: "Conquistado há 1 semana",
        icone: <FiCpu size={28} />,
        cor: "#ffe5e8",
        iconColor: "#e11d48",
    }
];


export default function PainelDoAluno() {
    return (

        <ProtegeRota tipoUsu={1}>

            <SidebarPosLogin perfil="aluno" >
                <div className={styles.container}>
                    <div className="row">
                        <div className={`col-12 col-sm-12 col-md-12 mt-5 mb-5 p-5 d-flex shadow-lg ${styles.heroPanel}`} style={{ borderRadius: "90px", background: "linear-gradient(55deg, var(--blue) 40%, #011827, #123d12)" }}>
                            <div className={`col-6 col-sm-6 col-md-6 d-flex flex-column gap-3 ${styles.heroContent}`}>
                                <div>
                                    <div className={`d-flex rounded justify-content-center align-items-center ${styles.streakBadge}`}>
                                        {icons.fire}
                                        <Texto texto="12 Dias seguidos!" classe="text-white" />
                                    </div>
                                </div>
                                <div className="">
                                    <Titulo titulo={`Olá, Pequeno Engenheiro!`} nivel={1} estilo={{ fontSize: "clamp(2rem, 7vw, 3.5rem)", color: "var(--color-primary)", lineHeight: 1.05 }} />
                                </div>
                                <div className="d-flex align-items-center gap-2">
                                    {icons.medal}
                                    <Nivel nivel={4} titulo="Mestre dos Circuitos" />
                                </div>
                                <div className="">
                                    <Xp currentXP={850} maxXP={1000} />
                                </div>
                            </div>
                            <div className={`col-6 col-sm-6 col-md-6 d-flex flex-column gap-3 align-items-end justify-content-center ${styles.heroAside}`}>
                                <div className={`d-flex p-4 gap-3 align-items-center ${styles.heroTrophy}`} style={{ width: "40%", borderRadius: 30, backgroundColor: "#9c9b9b65" }}>
                                    {icons.trophy}
                                    <Texto texto="5 Conquistas" classe="text-white" estilo={{ fontSize: "clamp(1.05rem, 4vw, 1.5rem)", whiteSpace: "nowrap" }} />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="row cards">
                        <div className="col-12 col-sm-12 col-md-4">
                            <CardInfo icone={icons.book} titulo={"Atividades Pendentes"} qntd={0} cor={"#fde68a88"} />
                        </div>
                        <div className="col-12 col-sm-12 col-md-4">
                            <CardInfo icone={icons.arm} titulo={"Atividades Em Andamento"} qntd={1} cor={"#ff9a9a "} />
                        </div>
                        <div className="col-12 col-sm-12 col-md-4">
                            <CardInfo icone={icons.bookcheck} titulo={"Atividades Concluídas"} qntd={4} cor={"#aafaa2 "} />
                        </div>
                    </div>

                    <div className={styles.progressPanel}>
                        <div className={styles.progressHeader}>
                            <div className={styles.progressLabel}>
                                <span className={styles.progressIcon}>
                                    <FiCheckCircle size={18} />
                                </span>
                                <span>Progresso da Missão</span>
                            </div>
                            <span className={styles.progressValue}>70% Concluído</span>
                        </div>

                        <div className={styles.progressMeta}>
                            <span>Etapas: 7 de 10 completas</span>
                            <span>+120 XP ao finalizar</span>
                        </div>

                        <div className={styles.progressBar} aria-label="Progresso da missão">
                            <div className={styles.progressBarFill} />
                        </div>

                        <div className={styles.actionRow}>
                            <Botao
                                href="#"
                                className={styles.secondaryButton}
                                estilo={{
                                    minWidth: "270px",
                                    padding: "0.9rem 1.6rem",
                                    backgroundColor: "#e5e7eb",
                                    color: "#0f172a",
                                    border: "1px solid #d4d4d8",
                                    fontWeight: 700,
                                    justifyContent: "center"
                                }}
                            >
                                <FiArrowRight size={18} />
                                Rever Diagrama Elétrico
                            </Botao>

                            <Botao
                                href="#"
                                className={styles.primaryButton}
                                estilo={{
                                    minWidth: "270px",
                                    padding: "0.9rem 1.6rem",
                                    backgroundColor: "#06263f",
                                    color: "#f8fafc",
                                    border: "1px solid #06263f",
                                    fontWeight: 700,
                                    justifyContent: "center"
                                }}
                            >
                                <FiPlay size={18} />
                                Retomar Aula &amp; Enviar Código
                            </Botao>
                        </div>
                    </div>

                    <div className={styles.questsSection}>
                        <div className={styles.questsHeader}>
                            <div className={styles.questsTitleWrap}>
                                <span className={styles.questsIcon}><FiCheckCircle size={18} /></span>
                                <Titulo titulo="Conquistas Recentes" nivel={3} estilo={{ fontSize: "2rem", color: "var(--blue)", margin: 0 }} />
                            </div>
                            <a href="#" className={styles.linkAll}>Ver Todas (12)</a>
                        </div>

                        <div className={styles.questsGrid}>
                            {conquistasRecentes.map((conquista) => (
                                <div key={conquista.titulo} className={styles.questCard}>
                                    <div className={styles.questIconWrap} style={{ backgroundColor: conquista.cor }}>
                                        <span style={{ color: conquista.iconColor }}>{conquista.icone}</span>
                                    </div>
                                    <h4 className={styles.questTitle}>{conquista.titulo}</h4>
                                    <p className={styles.questDescription}>{conquista.descricao}</p>
                                    <span className={styles.questStatus}>{conquista.status}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                <Footer />
            </SidebarPosLogin>
        </ProtegeRota>
    )
}