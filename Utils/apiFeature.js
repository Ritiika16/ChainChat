import { BrowserProvider, Contract } from "ethers";
import Web3Modal from "web3modal";
import { ChatAppAddress, ChatAppABI } from "../Context/constants";

// ✅ Helper to fetch the contract
const fetchContract = (signerOrProvider) =>
  new Contract(ChatAppAddress, ChatAppABI, signerOrProvider);

// ✅ Check if wallet is connected
export const CheckIfWalletConnected = async () => {
  try {
    if (typeof window === "undefined" || !window.ethereum) {
      console.log("Install MetaMask");
      return null;
    }

    const accounts = await window.ethereum.request({
      method: "eth_accounts",
    });
    return accounts.length > 0 ? accounts[0] : null;
  } catch (error) {
    console.log("Error while checking wallet connection:", error);
    return null;
  }
};

// ✅ Connect wallet manually
export const ConnectWallet = async () => {
  try {
    if (typeof window === "undefined" || !window.ethereum) {
      console.log("Install MetaMask");
      return null;
    }

    const accounts = await window.ethereum.request({
      method: "eth_requestAccounts",
    });
    
    // Check if connected to the right network (localhost:8545)
    const chainId = await window.ethereum.request({ method: "eth_chainId" });
    if (chainId !== "0x7a69") { // 31337 in hex
      try {
        await window.ethereum.request({
          method: "wallet_switchEthereumChain",
          params: [{ chainId: "0x7a69" }],
        });
      } catch (switchError) {
        // This error code indicates that the chain has not been added to MetaMask
        if (switchError.code === 4902) {
          await window.ethereum.request({
            method: "wallet_addEthereumChain",
            params: [
              {
                chainId: "0x7a69",
                chainName: "Hardhat Local",
                rpcUrls: ["http://127.0.0.1:8545"],
              },
            ],
          });
        } else {
          throw switchError;
        }
      }
    }
    
    return accounts[0];
  } catch (error) {
    console.log("Error while connecting to wallet:", error);
    return null;
  }
};

// ✅ Connect with contract using MetaMask directly
export const connectingWithContract = async () => {
  try {
    if (typeof window === "undefined" || !window.ethereum) {
      throw new Error("MetaMask not installed");
    }

    // Use MetaMask provider directly
    const provider = new BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    const contract = fetchContract(signer);

    return contract;
  } catch (error) {
    console.log("Error while connecting with contract:", error);
    throw error;
  }
};

// 👇 Expose globally for debugging (only in browser)
if (typeof window !== "undefined") {
  window.connectingWithContract = connectingWithContract;
}

// ✅ Convert blockchain time to readable format
export const convertTime = (time) => {
  const newTime = new Date(Number(time) * 1000);
  return `${newTime.getHours()}:${newTime.getMinutes()}:${newTime.getSeconds()} | Date: ${
    newTime.getDate()
  }/${newTime.getMonth() + 1}/${newTime.getFullYear()}`;
};
