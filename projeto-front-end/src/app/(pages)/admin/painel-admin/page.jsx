"use client"

import { useState, useEffect } from "react";
import Footer from "@/app/components/Footer/Footer";
import SidebarPosLogin from "@/app/components/SidebarPosLogin/SidebarPosLogin";
import Titulo from "@/app/components/Titulo/Titulo";
import Botao from "@/app/components/Botoes/Botao/Botao";
import TabelaAulas from "./TabelaAulas/TabelaAulas";
import Calendario from "./Calendario/Calendario";
import Duvidas from "./Duvidas/Duvidas";
import AdicionarAula from "./AdicionarAula/AdicionarAula";
import ProtegeRota from "@/app/components/ProtegeRota/ProtegeRota"

import styles from "./paineladmin.module.css";

import { FaUserFriends } from "react-icons/fa";
import { FaCircle } from "react-icons/fa";
import { FaUsers } from "react-icons/fa";
import { RiQuestionnaireLine } from "react-icons/ri";
import { PiBookOpenText } from "react-icons/pi";
import { BiSolidSchool } from "react-icons/bi";
import { CiSearch } from "react-icons/ci";
import { IoFilter } from "react-icons/io5";
import { FaPlus } from "react-icons/fa";
import axios from "axios";

const linksAdmin = [
    { label: "Painel Admin", href: "/admin/painel-admin" },
    { label: "Perfil", href: "/perfil" }
];

export default function PainelAdmin() {


    const icons = {
        user: (
            <FaUserFriends className="p-3 rounded-circle text-white" size={58} style={{ backgroundColor: "var(--blue)" }} />
        ),
        plus: (
            <FaPlus className="p-2 rounded-circle text-white" size={38} style={{ backgroundColor: "var(--blue)" }} />
        )
    }

    const [abreModal, setModalAberto] = useState(false)
    const [atualizarTbl, setAtualizarTbl] = useState(false);

    const [indicador, setIndicadores] = useState({})
    const [erro, setErro] = useState("");

    useEffect(() => {

        async function buscarIndicadores() {
            try {
                const resposta = await axios.get(
                    "http://localhost:8000/api/admin"
                );

                setIndicadores(resposta.data);
                setErro("");
            } catch (erro) {
                console.error("Erro ao buscar indicadores:", erro);
                setErro("Erro os indicadores.");
            } finally {

            }
        }
        buscarIndicadores();

    }, []);

    const [pesquisa, setPesquisa] = useState("");

    const cardMos = [
        {
            id: 1,
            descricao: "ALUNOS ATIVOS",
            metrica: indicador.qtd_alunos,
            icon: <FaUsers className="p-2 rounded-circle" size={48} style={{ backgroundColor: "#cfe5ff" }} />,
            cores: { color: "#001629" },
        },
        {
            id: 2,
            descricao: "CHAMADOS ABERTOS",
            metrica: indicador.qtd_chamados,
            icon: <RiQuestionnaireLine className="p-2 rounded-circle" size={48} style={{ backgroundColor: "#FFDAD4" }} />,
            cores: { color: "#BB0402" },
        },
        {
            id: 3,
            descricao: "MÓDULOS PUBLICADOS",
            metrica: indicador.qtd_conteudos,
            icon: <PiBookOpenText className="p-2 rounded-circle" size={48} style={{ backgroundColor: "#cfe5ff" }} />,
            cores: { color: "#001629" },
        },
        {
            id: 4,
            descricao: "ESCOLAS CONVENIADAS",
            metrica: 0,
            icon: <BiSolidSchool className="p-2 rounded-circle border" size={48} />,
            cores: { color: "#001629" },
        }
    ]

    return (
        <ProtegeRota tipoUsu={3}>

            <SidebarPosLogin perfil="admin" links={linksAdmin}>

                <div className="container-fluid p-0" style={{ backgroundColor: "var(--color-primary)" }}>

                    <div className={`${styles.container} mt-4`} >
                        <div className="row justify-content-md-end justify-content-center g-3">
                            {
                                cardMos.map((item) => (
                                    <div className="col-xl-3 col-lg-6 col-12" key={item.id}>
                                        <div className="h-100 bg-white p-4" style={{ ...item.cores, borderRadius: '25px' }}>
                                            <div>
                                                <p className="fw-semibold" style={{ fontSize: "0.8em" }}>{item.descricao}</p>
                                            </div>
                                            <div className="d-flex justify-content-between align-items-center">
                                                <Titulo titulo={item.metrica} nivel={1} />
                                                {item.icon}
                                            </div>
                                        </div>
                                    </div>
                                ))
                            }
                        </div>
                    </div>


                    <div className={`${styles.container} mt-4`} >

                        <div className="p-4 rounded-5 bg-white position-relative">

                            <div className="d-flex justify-content-lg-between justify-content-sm-center align-items-center flex-wrap gap-2">
                                <Titulo titulo="Histórico de aulas publicadas" nivel={3} />
                                <div className="d-flex flex-wrap gap-3">
                                    <div className="d-flex align-items-center rounded-5" style={{ backgroundColor: "#F1F3FF" }}>
                                        <CiSearch className="search-icon mx-2" size={20} />
                                        <input
                                            type="text"
                                            className="border-0 p-2 rounded-end-5"
                                            placeholder="Buscar por título ou kit..."
                                            style={{ backgroundColor: "#F1F3FF" }}
                                            value={pesquisa}
                                            onChange={(e) => setPesquisa(e.target.value)} />
                                    </div>
                                    <button className="px-4 py-2 border-0 rounded-5 fw-semibold d-flex align-items-center gap-2" style={{ backgroundColor: "#F1F3FF" }}><IoFilter /> Filtrar</button>
                                </div>
                            </div>

                            <hr />

                            <TabelaAulas atualizarTbl={atualizarTbl} pesquisa={pesquisa} />

                            <div className="position-absolute end-0 bottom-0 p-4">
                                <button
                                    className="border-0 bg-transparent"
                                    onClick={() => setModalAberto(true)}
                                >
                                    {icons.plus}
                                </button>
                                <AdicionarAula abrirModal={abreModal} fecharModal={() => setModalAberto(false)} setAtualizarTbl={setAtualizarTbl} />
                            </div>
                        </div>
                    </div>


                    <div className={`${styles.container} mt-4`} >
                        <div className="bg-white p-5 rounded-5">
                            <Calendario />
                        </div>
                    </div>

                    <div className={`${styles.container} py-4`} >
                        <div className="bg-white rounded-5 p-5">
                            <div className="d-flex align-items-center gap-3">
                                <FaCircle className="p-2 rounded-circle" style={{ backgroundColor: "#e02a1b" }} />
                                <Titulo titulo="Central de dúvidas" nivel={3} />
                            </div>

                            <Duvidas />

                        </div>
                    </div>


                </div>

            </SidebarPosLogin>
        </ProtegeRota>
    )

}