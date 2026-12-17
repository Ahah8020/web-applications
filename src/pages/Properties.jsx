import { Link } from 'react-router-dom';

function Properties() {
    return (
    <section>
        <h2 className="section-title">Объекты</h2>
        <p>Здесь будет полный список объектов недвижимости, фильтры и поиск.</p>
        <p><Link to="/">← Вернуться на главную</Link></p>
    </section>
    );
}

export default Properties;