"use client";

import { useEffect, useState } from "react";
import axios from "axios";

axios.defaults.withCredentials = true;
axios.defaults.withXSRFToken = true;
axios.defaults.headers.common["Accept"] = "application/json";

export default function RotaProtegida({ children, tipoUsu }) {

    const [autenticado, setAutenticado] = useState(null);

    useEffect(() => {

        let ativo = true;

        async function verificarLogin() {

            try {

                const resposta = await axios.get(
                    "http://localhost:8000/api/usuario"
                );

                if (!ativo) return;

                if (Number(tipoUsu) !== Number(resposta.data.tipId)) {

                    setAutenticado(false);
                    window.history.back();
                    return;

                }

                setAutenticado(true);

            } catch (erro) {

                if (!ativo) return;

                setAutenticado(false);

                console.error(erro);

                if (erro.response?.status === 401) {
                    window.location.replace("/login");
                }

            }
        }

        verificarLogin();

        return () => {
            ativo = false;
        };

    }, [tipoUsu]);

    if (autenticado === null) {
        return <p>Carregando...</p>;
    }

    return autenticado ? children : null;
}