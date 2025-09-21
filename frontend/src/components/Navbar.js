import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [walletConnected, setWalletConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState('');

  const connectWallet = async () => {
    try {
      if (window.cardano && window.cardano.nami) {
        const api = await window.cardano.nami.enable();
        const address = await api.getChangeAddress();
        setWalletAddress(address);
        setWalletConnected(true);
      } else {
        alert('Please install Nami wallet to play StrawHatCardano!');
      }
    } catch (error) {
      console.error('Failed to connect wallet:', error);
      alert('Failed to connect wallet. Please try again.');
    }
  };

  const disconnectWallet = () => {
    setWalletConnected(false);
    setWalletAddress('');
  };

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-content">
          <Link to="/" className="logo">
            🏴‍☠️ StrawHatCardano
          </Link>
          
          <ul className="nav-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/game">Game</Link></li>
            <li><Link to="/marketplace">Marketplace</Link></li>
          </ul>

          <div>
            {walletConnected ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <span className="wallet-address">
                  {walletAddress.slice(0, 10)}...{walletAddress.slice(-8)}
                </span>
                <button className="btn btn-secondary" onClick={disconnectWallet}>
                  Disconnect
                </button>
              </div>
            ) : (
              <button className="btn btn-primary" onClick={connectWallet}>
                Connect Wallet
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;