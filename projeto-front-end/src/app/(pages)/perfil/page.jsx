"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import axios from "axios";
import {
    FiArrowLeft,
    FiCalendar,
    FiCamera,
    FiLock,
    FiMail,
    FiPhone,
    FiSave,
    FiUser,
} from "react-icons/fi";
import SidebarPosLogin from "@/app/components/SidebarPosLogin/SidebarPosLogin";
import styles from "./perfil.module.css";

const API = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000").replace(/\/$/, "");

const api = axios.create({
    baseURL: API,
    withCredentials: true,
    withXSRFToken: true,
    headers: { Accept: "application/json" },
});

const tiposUsuario = {
    1: { nome: "Aluno", menu: "aluno", rota: "/aluno/painel-do-aluno" },
    2: { nome: "Educador", menu: "escola", rota: "/escola/painel-do-educador" },
    3: { nome: "Administrador", menu: "admin", rota: "/admin/painel-admin" },
};

function criarFormulario(usuario) {
    return {
        usuNome: usuario.usuNome ?? "",
        usuEmail: usuario.usuEmail ?? "",
        usuTelefone: usuario.usuTelefone ?? "",
        usuBio: usuario.usuBio ?? "",
        senhaAtual: "",
        usuSenha: "",
        usuSenha_confirmation: "",
    };
}

function obterMensagemErro(erro) {
    const dados = erro.response?.data;
    const errosValidacao = Object.values(dados?.errors ?? {}).flat();

    if (errosValidacao.length > 0) return errosValidacao.join(" ");
    if (erro.response?.status === 401) return "Sua sessão expirou. Entre novamente.";
    if (erro.response?.status === 419) return "Sessão expirada. Entre novamente e tente salvar.";
    if (erro.response?.status === 413) return "A imagem enviada é muito grande.";
    if (erro.response?.status >= 500) return "O servidor encontrou um erro. Confira o Laravel e o banco de dados.";

    return dados?.message ?? "Não foi possível conectar ao servidor Laravel. Verifique se ele está iniciado.";
}

export default function Perfil() {
    const router = useRouter();
    const inputFoto = useRef(null);

    const [usuario, setUsuario] = useState(null);
    const [form, setForm] = useState(null);
    const [carregando, setCarregando] = useState(true);
    const [salvando, setSalvando] = useState(false);
    const [mensagem, setMensagem] = useState(null);
    const [foto, setFoto] = useState(null);
    const [preview, setPreview] = useState(null);
    const [removerFoto, setRemoverFoto] = useState(false);
    const [fotoFalhou, setFotoFalhou] = useState(false);

    useEffect(() => {
        let componenteAtivo = true;

        async function carregarPerfil() {
            try {
                const resposta = await api.get("/api/usuario");
                if (!componenteAtivo) return;

                setUsuario(resposta.data);
                setForm(criarFormulario(resposta.data));
            } catch (erro) {
                if (!componenteAtivo) return;

                if (erro.response?.status === 401) {
                    router.replace("/login");
                } else {
                    setMensagem({ tipo: "danger", texto: obterMensagemErro(erro) });
                }
            } finally {
                if (componenteAtivo) setCarregando(false);
            }
        }

        carregarPerfil();

        return () => {
            componenteAtivo = false;
        };
    }, [router]);

    useEffect(() => {
        if (!foto) {
            setPreview(null);
            return undefined;
        }

        const urlTemporaria = URL.createObjectURL(foto);
        setPreview(urlTemporaria);

        return () => URL.revokeObjectURL(urlTemporaria);
    }, [foto]);

    function alterarCampo(event) {
        const { name, value } = event.target;
        setForm((anterior) => ({ ...anterior, [name]: value }));
    }

    function selecionarFoto(event) {
        const arquivo = event.target.files?.[0];
        if (!arquivo) return;

        const formatosPermitidos = ["image/jpeg", "image/png", "image/webp"];
        const tamanhoMaximo = 2 * 1024 * 1024;

        if (!formatosPermitidos.includes(arquivo.type) || arquivo.size > tamanhoMaximo) {
            setMensagem({
                tipo: "danger",
                texto: "Escolha uma foto JPG, PNG ou WEBP de até 2 MB.",
            });
            event.target.value = "";
            return;
        }

        setFoto(arquivo);
        setRemoverFoto(false);
        setFotoFalhou(false);
        setMensagem(null);
    }

    function limparFoto() {
        setFoto(null);
        setRemoverFoto(true);
        setFotoFalhou(false);

        if (inputFoto.current) inputFoto.current.value = "";
    }

    function cancelarAlteracoes() {
        if (!usuario) return;

        setForm(criarFormulario(usuario));
        setFoto(null);
        setRemoverFoto(false);
        setFotoFalhou(false);
        setMensagem(null);

        if (inputFoto.current) inputFoto.current.value = "";
    }

    async function salvar(event) {
        event.preventDefault();
        setMensagem(null);

        if (form.usuSenha !== form.usuSenha_confirmation) {
            setMensagem({ tipo: "danger", texto: "A confirmação da nova senha não confere." });
            return;
        }

        const dados = new FormData();
        Object.entries(form).forEach(([chave, valor]) => dados.append(chave, valor));
        dados.append("removerFoto", removerFoto ? "1" : "0");

        if (foto) dados.append("usuFoto", foto);

        setSalvando(true);

        try {
            await api.get("/sanctum/csrf-cookie");
            const resposta = await api.post("/api/usuario/perfil", dados);

            setUsuario(resposta.data.usuario);
            setForm(criarFormulario(resposta.data.usuario));
            setFoto(null);
            setRemoverFoto(false);
            setFotoFalhou(false);

            if (inputFoto.current) inputFoto.current.value = "";

            setMensagem({ tipo: "success", texto: resposta.data.message || "Perfil atualizado com sucesso!" });
        } catch (erro) {
            if (erro.response?.status === 401) {
                router.replace("/login");
            } else {
                setMensagem({ tipo: "danger", texto: obterMensagemErro(erro) });
            }
        } finally {
            setSalvando(false);
        }
    }

    if (carregando) {
        return (
            <div className="min-vh-100 d-flex align-items-center justify-content-center p-4">
                <p role="status" className="text-muted mb-0">Carregando seu perfil...</p>
            </div>
        );
    }

    if (!usuario || !form) {
        return (
            <div className="min-vh-100 d-flex align-items-center justify-content-center p-4">
                <div className="text-center" style={{ maxWidth: "520px" }}>
                    <h1 className="h3 mb-3" style={{ color: "var(--blue)" }}>Não foi possível abrir seu perfil</h1>
                    <p role="alert" className="text-muted mb-4">
                        {mensagem?.texto ?? "Faça login para acessar suas informações."}
                    </p>
                    <Link href="/login" className="btn btn-success rounded-pill px-4">Ir para o login</Link>
                </div>
            </div>
        );
    }

    const tipo = tiposUsuario[Number(usuario.tipId)] ?? {
        nome: "Usuário",
        menu: usuario.tipId == 3 ? 'admin' : 'aluno',
        rota: "/",
    };

    const iniciais = form.usuNome
        ?.trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((parte) => parte[0])
        .join("")
        .toUpperCase() || "U";

    const fotoUrl = preview || (
        !removerFoto && usuario.usuFoto
            ? `${API}/api/usuario/foto?v=${encodeURIComponent(usuario.usuFoto)}`
            : null
    );

    const dataCadastro = usuario.created_at
        ? new Date(usuario.created_at).toLocaleDateString("pt-BR")
        : "Não informado";

    const precisaSenha = form.usuEmail !== usuario.usuEmail || Boolean(form.usuSenha)


    const linksAdmin = [
        { label: "Painel Admin", href: "/admin/painel-admin" },
        { label: "Perfil", href: "/perfil" }
    ];

    return (
        <SidebarPosLogin perfil={tipo.menu} links={usuario.tipId == 3 ? linksAdmin : ''}>
            <div className={styles.pagina}>
                <header className={styles.cabecalho}>
                    <div>
                        <span className={styles.sobretitulo}>MINHA CONTA</span>
                        <h1>Meu perfil</h1>
                        <p>Gerencie suas informações pessoais e de acesso.</p>
                    </div>
                    <Link href={tipo.rota} className={styles.voltar}>
                        <FiArrowLeft /> Voltar ao painel
                    </Link>
                </header>

                <form onSubmit={salvar} className={styles.grade}>
                    <aside className={styles.resumo}>
                        <div className={styles.capa} />

                        <div className={styles.identidade}>
                            <div className={styles.avatar}>
                                {fotoUrl && !fotoFalhou ? (
                                    // eslint-disable-next-line @next/next/no-img-element
                                    <img
                                        src={fotoUrl}
                                        alt={`Foto de perfil de ${form.usuNome || "usuário"}`}
                                        onError={() => setFotoFalhou(true)}
                                    />
                                ) : (
                                    <span aria-label="Iniciais do usuário">{iniciais}</span>
                                )}

                                <button
                                    type="button"
                                    className={styles.camera}
                                    title="Alterar foto"
                                    aria-label="Alterar foto"
                                    disabled={salvando}
                                    onClick={() => inputFoto.current?.click()}
                                >
                                    <FiCamera size={19} />
                                </button>
                            </div>

                            <input
                                ref={inputFoto}
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                onChange={selecionarFoto}
                                hidden
                                disabled={salvando}
                            />

                            <h2>{form.usuNome || "Seu nome"}</h2>
                            <p className={styles.email}>{form.usuEmail}</p>
                            <span className={styles.tipo}>{tipo.nome}</span>

                            <div className={styles.acoesFoto}>
                                <button
                                    type="button"
                                    className="btn btn-outline-secondary btn-sm"
                                    disabled={salvando}
                                    onClick={() => inputFoto.current?.click()}
                                >
                                    Alterar foto
                                </button>

                                {(foto || (!removerFoto && usuario.usuFoto)) && (
                                    <button
                                        type="button"
                                        className="btn btn-sm text-danger"
                                        disabled={salvando}
                                        onClick={limparFoto}
                                    >
                                        Remover
                                    </button>
                                )}
                            </div>

                            <small className="text-muted">JPG, PNG ou WEBP · até 2 MB</small>
                        </div>

                        <div className={styles.detalhes}>
                            <div>
                                <FiUser />
                                <span>
                                    <small>ID do usuário</small>
                                    <strong>#{usuario.usuId}</strong>
                                </span>
                            </div>
                            <div>
                                <FiCalendar />
                                <span>
                                    <small>Membro desde</small>
                                    <strong>{dataCadastro}</strong>
                                </span>
                            </div>
                        </div>
                    </aside>

                    <div className={styles.formulario}>
                        <section className={styles.cartao}>
                            <h2><FiUser /> Informações pessoais</h2>
                            <p>Atualize os dados associados à sua conta.</p>

                            <fieldset disabled={salvando} className={styles.campos}>
                                <div className={styles.largo}>
                                    <label htmlFor="usuNome">Nome completo</label>
                                    <input
                                        className="form-control"
                                        id="usuNome"
                                        name="usuNome"
                                        value={form.usuNome}
                                        onChange={alterarCampo}
                                        required
                                        maxLength={255}
                                        autoComplete="name"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="usuEmail"><FiMail /> E-mail</label>
                                    <input
                                        className="form-control"
                                        id="usuEmail"
                                        type="email"
                                        name="usuEmail"
                                        value={form.usuEmail}
                                        onChange={alterarCampo}
                                        required
                                        maxLength={255}
                                        autoComplete="email"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="usuTelefone"><FiPhone /> Telefone (opcional)</label>
                                    <input
                                        className="form-control"
                                        id="usuTelefone"
                                        type="tel"
                                        name="usuTelefone"
                                        value={form.usuTelefone}
                                        onChange={alterarCampo}
                                        maxLength={30}
                                        autoComplete="tel"
                                        placeholder="(00) 00000-0000"
                                    />
                                </div>

                                <div className={styles.largo}>
                                    <label htmlFor="usuBio">Sobre mim (opcional)</label>
                                    <textarea
                                        className="form-control"
                                        id="usuBio"
                                        name="usuBio"
                                        value={form.usuBio}
                                        onChange={alterarCampo}
                                        maxLength={500}
                                        rows={4}
                                        placeholder="Conte um pouco sobre você e seus interesses."
                                    />
                                    <small className={styles.contador}>{form.usuBio.length}/500</small>
                                </div>
                            </fieldset>
                        </section>

                        <section className={styles.cartao}>
                            <h2><FiLock /> Segurança da conta</h2>
                            <p>Informe a senha atual somente se for alterar o e-mail ou a senha.</p>

                            <fieldset disabled={salvando} className={styles.campos}>
                                <div className={styles.largo}>
                                    <label htmlFor="senhaAtual">Senha atual</label>
                                    <input
                                        className="form-control"
                                        id="senhaAtual"
                                        type="password"
                                        name="senhaAtual"
                                        value={form.senhaAtual}
                                        onChange={alterarCampo}
                                        autoComplete="current-password"
                                        required={precisaSenha}
                                    />
                                </div>

                                <div>
                                    <label htmlFor="usuSenha">Nova senha (opcional)</label>
                                    <input
                                        className="form-control"
                                        id="usuSenha"
                                        type="password"
                                        name="usuSenha"
                                        value={form.usuSenha}
                                        onChange={alterarCampo}
                                        minLength={8}
                                        maxLength={72}
                                        autoComplete="new-password"
                                        placeholder="Pelo menos 8 caracteres"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="usuSenha_confirmation">Confirmar nova senha</label>
                                    <input
                                        className="form-control"
                                        id="usuSenha_confirmation"
                                        type="password"
                                        name="usuSenha_confirmation"
                                        value={form.usuSenha_confirmation}
                                        onChange={alterarCampo}
                                        autoComplete="new-password"
                                        required={Boolean(form.usuSenha)}
                                    />
                                </div>
                            </fieldset>
                        </section>

                        {mensagem && (
                            <div role="alert" className={`alert alert-${mensagem.tipo} mb-0`}>
                                {mensagem.texto}
                            </div>
                        )}

                        <div className={styles.rodape}>
                            <button
                                type="button"
                                className="btn btn-light border"
                                disabled={salvando}
                                onClick={cancelarAlteracoes}
                            >
                                Cancelar alterações
                            </button>
                            <button type="submit" className={styles.salvar} disabled={salvando}>
                                <FiSave /> {salvando ? "Salvando..." : "Salvar alterações"}
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </SidebarPosLogin>
    );
}
