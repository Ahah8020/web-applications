import { Link } from 'react-router-dom';

function NotFoundPage() {
    return (
    <section style={{ textAlign: 'center', padding: '60px 20px' }}>
        <h2 className="section-title">Страница не найдена</h2>
        <p>Такого адреса в приложении нет.</p>
        <p><Link to="/">Вернуться на главную</Link></p>
    </section>
    );
}

export default NotFoundPage;