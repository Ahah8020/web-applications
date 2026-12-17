import { Link } from 'react-router-dom';

function ContractsPage() {
    return (
    <section>
        <h2 className="section-title">Договоры</h2>
        <p>Здесь будет реестр договоров аренды: сроки, арендаторы и статусы оплат.</p>
        <p><Link to="/">← Вернуться на главную</Link></p>
    </section>
    );
}

export default ContractsPage;