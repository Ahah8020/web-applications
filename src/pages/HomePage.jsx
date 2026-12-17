import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getPropertiesMock } from '../data/properties';

function HomePage() {
    const [properties, setProperties] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
    getPropertiesMock().then((data) => {
        setProperties(data);
        setIsLoading(false);
    });
    }, []);

    return (
    <>
        <section className="hero-block">
        <h1 className="hero-title">Учёт объектов недвижимости «RentHub»</h1>
        <p className="hero-subtitle">
            Система автоматизации арендного фонда, контроля занятости помещений и взаиморасчетов в Барнауле.
        </p>
        </section>

        <section className="catalog-section">
        <h2 className="section-title">Объекты в управлении</h2>

        {isLoading ? (
            <div style={{ textAlign: 'center', fontSize: '22px', color: '#7f8c8d', padding: '50px 0', fontWeight: 'bold' }}>
            Загрузка списка объектов...
            </div>
        ) : (
            <div className="properties-grid">
            {properties.map((item) => (
                <div className="property-card" key={item.id}>
                <img src={item.src} alt={item.title} className="card-image" />
                <div className="card-body">
                    <span className="type-badge">{item.type}</span>
                    <h3 className="card-title">{item.title}</h3>
                    <p className="card-description">{item.description}</p>
                    <p className="card-location">{item.location}</p>
                    <div className="card-footer">
                    <span className="card-price">{item.pricePerNight} ₽ / ночь</span>
                    <Link to="/properties" className="card-button">Подробнее</Link>
                    </div>
                </div>
                </div>
            ))}
            </div>
        )}
        </section>
    </>
    );
}

export default HomePage;