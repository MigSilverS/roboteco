import { Modal } from "reactstrap";
import styles from "../paineldoeducador.module.css";

export default function CorrigirEntrega({ correcao, fechar, salvar }) {
    function corrigir(event) {
        event.preventDefault();

        const dados = new FormData(event.currentTarget);
        salvar(correcao.publicacaoId, correcao.entrega.usuId, {
            nota: Number(dados.get("nota")),
            devolutiva: dados.get("devolutiva").trim()
        });
    }

    return (
        <Modal
            isOpen
            toggle={fechar}
            labelledBy="titulo-correcao-educador"
            contentClassName="rounded-4"
            centered
            scrollable
            trapFocus
        >
            <div className="modal-header">
                <h2 id="titulo-correcao-educador" className="modal-title h4 fw-bold">Corrigir entrega</h2>
                <button className="btn-close" type="button" aria-label="Fechar" onClick={fechar} />
            </div>
            <div className="modal-body">
                <p className="fw-bold">{correcao.material.titulo}</p>
                <p className="small text-body-secondary mt-1">{correcao.material.descricao}</p>
                <div className={`${styles.fundoSuave} p-3 my-3`}>
                    <p className="fw-bold">Resposta de {correcao.nomeAluno}</p>
                    <p className="mt-1">{correcao.entrega.resposta}</p>
                </div>
                <form id="form-correcao-educador" onSubmit={corrigir}>
                    <div className="mb-3">
                        <label className="form-label fw-semibold" htmlFor="educador-nota">Nota (0 a 10)</label>
                        <input className="form-control" id="educador-nota" name="nota" type="number" min="0" max="10" step="0.1" required />
                    </div>
                    <div>
                        <label className="form-label fw-semibold" htmlFor="educador-devolutiva">Devolutiva (opcional)</label>
                        <textarea className="form-control" id="educador-devolutiva" name="devolutiva" rows={3} />
                    </div>
                </form>
            </div>
            <div className="modal-footer">
                <button className="btn btn-light rounded-pill px-3" type="button" onClick={fechar}>Cancelar</button>
                <button className="btn btn-blue rounded-pill fw-semibold px-4" type="submit" form="form-correcao-educador">Salvar correção</button>
            </div>
        </Modal>
    );
}
