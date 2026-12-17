import { NavLink, Outlet } from 'react-router-dom';
function Layout() {
    return (
    <>
        <header className="site-header">
        <div className="logo-container">
            <img src="logo.png" alt="RentHub" className="site-logo" onError={(e) => e.currentTarget.style.display = 'none'} />
            <span style={{ fontSize: '24px', fontWeight: 'bold', color: '#ecf0f1', marginLeft: '10px' }}>RentHub
            </span>
        </div>

        <nav className="navigation">
            <ul className="nav-list">
            <li><NavLink to="/" className="nav-link">Главная</NavLink></li>
            <li><NavLink to="/properties" className="nav-link">Объекты</NavLink></li>
            <li><NavLink to="/contracts" className="nav-link">Договоры</NavLink></li>
            </ul>
        </nav>
        </header>

        <main className="main-container">
        <Outlet />
        </main>
    </>
    );
}

export default Layout;