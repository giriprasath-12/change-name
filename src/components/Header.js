import React from 'react';
import logo from '../assets/skill-inventory-logo.png'; // Updated logo path

const Header = () => {
    return (
        <header className="app-header">
            <img src={logo} alt="Skill Inventory Logo" className="app-logo" />
            <h1 className="app-title">Skill Inventory</h1>
        </header>
    );
}

export default Header;