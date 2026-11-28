import { conteudos } from "@/app/dados/conteudos";

export const materiaisEducador = Object.entries(conteudos).flatMap(([id, conteudo]) => {
    const material = {
        id: `conteudo:${id}`,
        tipo: "Conteúdo",
        titulo: conteudo.titulo,
        categoria: conteudo.categoria,
        descricao: conteudo.descricao
    };

    if (!conteudo.atividade) {
        return [material];
    }

    return [
        {
            id: `atividade:${id}`,
            tipo: "Atividade",
            titulo: conteudo.atividade.titulo,
            categoria: conteudo.categoria,
            descricao: conteudo.atividade.descricao
        },
        material
    ];
});

export const gruposIniciais = [
    {
        id: "8-ano-a",
        nome: "8º ano A",
        alunos: [
            { usuId: 101, usuNome: "Luiza Martins", usuEmail: "luiza.martins@exemplo.test" },
            { usuId: 102, usuNome: "Gabriel Silva", usuEmail: "gabriel.silva@exemplo.test" },
            { usuId: 103, usuNome: "Mariana Lopes", usuEmail: "mariana.lopes@exemplo.test" }
        ],
        convites: ["pedro.costa@exemplo.test"]
    },
    {
        id: "9-ano-b",
        nome: "9º ano B",
        alunos: [
            { usuId: 104, usuNome: "Ana Ribeiro", usuEmail: "ana.ribeiro@exemplo.test" },
            { usuId: 105, usuNome: "Rafael Santos", usuEmail: "rafael.santos@exemplo.test" }
        ],
        convites: []
    }
];

export const publicacoesIniciais = [
    {
        id: "publicacao-1",
        grupoId: "8-ano-a",
        materialId: "atividade:sequencias-e-comandos",
        publicadaEm: "2026-11-24T09:00:00-03:00",
        entregas: [
            {
                usuId: 101,
                enviadaEm: "2026-11-25T10:30:00-03:00",
                resposta: "Avancei duas casas, virei à direita e avancei mais uma. Quando o caminho ficou errado, testei os comandos um por um e corrigi a direção.",
                nota: null
            },
            {
                usuId: 102,
                enviadaEm: "2026-11-25T13:00:00-03:00",
                resposta: "Comecei avançando uma casa, virei à esquerda e avancei mais duas.",
                nota: 9,
                devolutiva: "Os comandos estão claros. Na próxima entrega, registre também como você testou o caminho."
            }
        ]
    },
    {
        id: "publicacao-2",
        grupoId: "9-ano-b",
        materialId: "atividade:conhecendo-os-circuitos",
        publicadaEm: "2026-11-23T09:00:00-03:00",
        entregas: [
            {
                usuId: 104,
                enviadaEm: "2026-11-24T14:00:00-03:00",
                resposta: "Desenhei o interruptor aberto. Assim, o caminho da corrente fica interrompido e a lâmpada apaga.",
                nota: null
            }
        ]
    },
    {
        id: "publicacao-3",
        grupoId: "8-ano-a",
        materialId: "conteudo:de-onde-vem-os-robos",
        publicadaEm: "2026-11-20T09:00:00-03:00",
        entregas: []
    }
];
