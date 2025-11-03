import { ethers } from "ethers";
import FundTrackerAbi from "../abi/FundTracker.json";

// Replace with your deployed contract address
const CONTRACT_ADDRESS = "YOUR_DEPLOYED_CONTRACT_ADDRESS_HERE";

export const getProvider = () => {
  if (!window.ethereum) {
    alert("Please install MetaMask!");
    return null;
  }
  const provider = new ethers.BrowserProvider(window.ethereum);
  return provider;
};

export const getContract = async () => {
  const provider = getProvider();
  if (!provider) return null;

  const signer = await provider.getSigner();
  const contract = new ethers.Contract(CONTRACT_ADDRESS, FundTrackerAbi.abi, signer);
  return contract;
};
