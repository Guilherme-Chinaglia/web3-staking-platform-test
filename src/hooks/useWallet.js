import { ethers, formatEther } from "ethers";
import { useCallback, useEffect, useState } from "react";

export const useWallet = () => {
  const [account, setAccount] = useState('');
  const [isConnected, setIsConnected] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showInstallModal, setShowInstallModal] = useState(false);
  const [balance, setBalance] = useState(0);

  const getProvider = () => {
    if (!window.ethereum) {
      setShowInstallModal(true);
      setLoading(false);
      return;
      //throw new Error("No Ethereum provider detected");
    }
    return new ethers.BrowserProvider(window.ethereum);
    //return new ethers.providers.Web3Provider(window.ethereum);// Version before 6
  }

  const isMetaMaskAvailable = () => {
    return typeof window !== 'undefined' && window.ethereum;
  };

  const checkConnection = useCallback(async () => {
    try {
      if (window.ethereum) {
        const provider = getProvider();
        const accounts = await provider.listAccounts();

        if (accounts.length > 0) {
          const address = accounts[0].address;
          setAccount(address);
          setIsConnected(true);
          await getBalance(address);
        }
      }
    } catch (error) {
      console.log("Error checking connection:", error);
    }
  }, [])

  useEffect(() => {
    checkConnection();
  }, [checkConnection])


  const connectWallet = async () => {
    setLoading(true);
    setError('');

    if (!isMetaMaskAvailable()) {
      setShowInstallModal(true);
      setLoading(false);
      return;
    }

    try {
      const provider = getProvider();
      await provider.send('eth_requestAccounts', []);

      const signer = await provider.getSigner();
      const address = await signer.getAddress();

      setAccount(address);
      setIsConnected(true);
      await getBalance(address);

    } catch (error) {
      console.error("Error connecting wallet:", error);
      if (error.code === 4001) {
        setError('user rejected action');
      } else {
        setError('Error connecting with the MetaMask wallet');
      }
    } finally {
      setLoading(false);
    }
  }

  const disconnectWallet = async () => {
    try {
      setAccount('');
      setBalance('');
      setIsConnected(false);
      setError('');

      if (window.ethereum && window.ethereum.request) {
        try {
          await window.ethereum.request({
            method: "wallet_requestPermissions",
            params: [{
              eth_accounts: {}
            }]
          });
        } catch (err) {
          console.log('Permission reset not supported, only clearing local state');
        }
      }

    } catch (err) {
      console.error('Error disconnecting:', err);
      setAccount('');
      setBalance('');
      setIsConnected(false);
      setError('');
    }
  };

  const getBalance = async (address) => {
    try {
      const provider = getProvider();
      const balance = await provider.getBalance(address);
      setBalance(formatEther(balance));
    } catch (error) {
      console.error("Error getting balance:", error);
    }
  }

  const formatAddress = (address) => {
    if (!address) return '';
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };


  return {
    account,
    isConnected,
    error,
    loading,
    connectWallet,
    disconnectWallet,
    showInstallModal,
    setShowInstallModal,
    formatAddress,
    balance
  }

}