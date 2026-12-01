import Titulo from "@/app/components/Titulo/Titulo";

export default function DetalhesConteudo() {

    const { id } = useParams();

    return (
        <>
            <Titulo titulo="Detalhes do conteúdo" />
        </>
    )

}