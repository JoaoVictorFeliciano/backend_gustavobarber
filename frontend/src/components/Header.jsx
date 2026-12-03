
import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import './Header.css'

function Header() {
    const [menuAberto, setMenuAberto] = useState(false)
    const { pathname } = useLocation()

    function fecharMenu() {
        setMenuAberto(false)
    }

    return (
        <header className="header">
            <Link to="/" className="logo" onClick={fecharMenu}>
                GUSTAVO<span>BARBER</span>
            </Link>

            <nav className={`navigation ${menuAberto ? 'aberta' : ''}`}>
                <Link to="/" onClick={fecharMenu}>Início</Link>
                <Link to="/servicos" onClick={fecharMenu}>Serviços</Link>
            </nav>

            {pathname !== '/' && (
                <Link
                    to="/agendamento"
                    className="header-button"
                    onClick={fecharMenu}
                >
                    Agendar horário
                </Link>
            )}

            <button
                className="menu-toggle"
                type="button"
                onClick={() => setMenuAberto(!menuAberto)}
                aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
                aria-expanded={menuAberto}
            >
                {menuAberto ? '✕' : '☰'}
            </button>
        </header>
    )
}

export default Header
