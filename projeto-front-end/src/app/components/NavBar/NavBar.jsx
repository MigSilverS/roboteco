import Link from "next/link";
import Image from "next/image";
import Botao from "../Botoes/Botao/Botao";
import logo from "@/app/images/roboteco_logo_site.png";

export default function NavBar() {
    return (
        <div>
            <nav
                className="navbar navbar-expand-lg navbar-light"
                style={{ backgroundColor: "var(--color-primary)", boxShadow: "0 0 5px 5px rgba(0, 0, 0, 0.16)" }}
            >
                <div className="container-fluid">

                    <a
                        className="navbar-brand d-flex align-items-center gap-2"
                        href="/"
                    >
                        <Image
                            src={logo}
                            alt="Logo Roboteco"
                            height={40}
                            style={{ width: "auto" }}
                            priority
                        />
                        <h2 className="fw-bolder">
                           <span style={{ color: "var(--red)" }}>Robo</span><span style={{ color: "var(--blue)" }}>teco.</span>
                        </h2>
                    </a>
                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarRoboteco"
                        aria-controls="navbarRoboteco"
                        aria-expanded="false"
                        aria-label="Alternar navegação"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarRoboteco">
                        <ul className="navbar-nav mx-lg-auto justify-content-center">
                            <li className="nav-item">
                                <Link href="/" className="nav-link" style={{ fontFamily: 'Quicksand' }}>Início</Link>
                            </li>
                            <li className="nav-item">
                                <Link href="/escola/para-escolas" className="nav-link" style={{ fontFamily: 'Quicksand' }}>Para Escolas</Link>
                            </li>
                            <li className="nav-item">
                                <Link href="/sobre-nos" className="nav-link" style={{ fontFamily: 'Quicksand' }}>Sobre nós</Link>
                            </li>
                        </ul>
                        <div className="d-flex align-items-center gap-2 gap-md-3">
                            <Botao
                                href="/login"
                                texto="Login"
                                classe="btn-light"
                                estilo={{ border: "1px solid #a8a8a8ff" }}
                            />
                            <Botao
                                href="/cadastro"
                                texto="Criar Conta"
                                classe="btn-danger"
                                estilo={{ border: "1px solid #a8a8a8ff" }}
                            />
                        </div>
                    </div>
                </div>
            </nav>
        </div>
    );
}
