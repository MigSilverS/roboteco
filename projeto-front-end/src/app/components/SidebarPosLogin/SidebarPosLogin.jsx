"use client";

import Link from "next/link";
import Image from "next/image";
import logo from "@/app/images/roboteco_logo_site.png";
import { usePathname } from "next/navigation";
import { useMemo, useState } from "react";
import styles from "./SidebarPosLogin.module.css";
import axios from "axios";
axios.defaults.withCredentials = true;
axios.defaults.withXSRFToken = true;
axios.defaults.headers.common["Accept"] = "application/json";

const linksPadrao = {
  aluno: [
    { label: "Meu Painel", href: "/aluno/painel-do-aluno" },
    { label: "Conteudos", href: "/aluno/conteudos" },
    { label: "Suporte", href: "/aluno/suporte" },
    { label: "Perfil", href: "/perfil" }
  ],
  admin: [
    { label: "Painel Admin", href: "/admin/painel-admin" },
    { label: "Conteudos", href: "/aluno/conteudos" },
    { label: "Perfil", href: "/perfil" }
  ],
  escola: [
    { label: "Painel do Educador", href: "/escola/painel-do-educador" },
    { label: "Perfil", href: "/perfil" }
  ]
};

const titulosPerfil = {
  aluno: "Area do Aluno",
  admin: "Area da Equipe",
  escola: "Área do Educador"
};

export default function SidebarPosLogin({ perfil = "aluno", links, children }) {
  const pathname = usePathname();
  const [menuAberto, setMenuAberto] = useState(false);

  const linksNavegacao = useMemo(() => {
    if (Array.isArray(links) && links.length > 0) {
      return links;
    }

    return linksPadrao[perfil] ?? linksPadrao.aluno;
  }, [links, perfil]);

  const tituloPerfil = titulosPerfil[perfil] ?? titulosPerfil.aluno;

  const renderLinks = (aoClicar) => (
    <nav className={styles.navList}>
      {linksNavegacao.map((item) => {
        const estaAtivo =
          pathname === item.href ||
          (item.href !== "/" && pathname?.startsWith(item.href));

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`${styles.navItem} ${estaAtivo ? styles.navItemAtivo : ""}`.trim()}
            onClick={aoClicar}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );

  const [erro, setErro] = useState("");

  async function logout() {

    try {
      await axios.post("http://localhost:8000/api/logout");
      window.location.href = "/login";
    } catch (erro) {
      console.error("Erro ao realizar logout:", erro);
      console.error(erro.response?.data);
      setErro("Erro no logout");
    } finally {

    }
  }

  return (
    <div className={styles.layoutRoot}>
      <aside className={`${styles.sidebarDesktop} d-none d-lg-flex flex-column`}>
        <div className={styles.brand}>
          <div className="d-flex align-items-center gap-2 text-center">
            <Image
              src={logo}
              alt="Logo Roboteco"
              height={60}
              style={{ width: "auto" }}
              priority
            />
            <h2 className={styles.brandTitle}>
              Robo<span style={{ color: "var(--red)" }}>teco.</span>
            </h2>
          </div>
          <span className={styles.brandBadge}>{tituloPerfil}</span>
        </div>

        {renderLinks()}

        <div className={styles.sideFooter}>
          <Link href="/" className={styles.navItem}>Pagina inicial</Link>
          <button onClick={logout} className={styles.logoutBtn}>
            Sair
          </button>
        </div>
      </aside>

      <main className={styles.mainArea}>
        <div className={`${styles.mobileTopbar} d-lg-none d-flex align-items-center justify-content-between`}>
          <div className="d-flex align-items-center gap-2 text-center">
            <Image
              src={logo}
              alt="Logo Roboteco"
              height={40}
              style={{ width: "auto" }}
              priority
            />
            <h2 className={styles.mobileBrand} style={{ color: "white" }}>
              Robo<span style={{ color: "var(--red)" }}>teco.</span>
            </h2>
          </div>

          <button
            type="button"
            className={`btn btn-light ${styles.mobileMenuBtn}`}
            onClick={() => setMenuAberto(true)}
            aria-label="Abrir menu lateral"
          >
            Menu
          </button>
        </div>

        <div
          className={`offcanvas offcanvas-start ${styles.offcanvasCustom} ${menuAberto ? "show" : ""}`}
          tabIndex={-1}
          aria-modal={menuAberto ? "true" : undefined}
          role="dialog"
          style={{ visibility: menuAberto ? "visible" : "hidden" }}
        >
          <div className={`offcanvas-header ${styles.offcanvasHeader}`}>
            <h5 className="offcanvas-title">
              {tituloPerfil}
            </h5>
            <button
              type="button"
              className="btn-close btn-close-white"
              aria-label="Close"
              onClick={() => setMenuAberto(false)}
            />
          </div>

          <div className="offcanvas-body d-flex flex-column">
            {renderLinks(() => setMenuAberto(false))}
            <div className={styles.sideFooter}>
              <Link href="/" className={styles.navItem} onClick={() => setMenuAberto(false)}>
                Pagina inicial
              </Link>
              <button onClick={logout} className={styles.logoutBtn}>
                Sair
              </button>
            </div>
          </div>
        </div>

        {menuAberto ? (
          <div
            className="offcanvas-backdrop fade show d-lg-none"
            onClick={() => setMenuAberto(false)}
          />
        ) : null}

        {children}
      </main>
    </div>
  );
}
