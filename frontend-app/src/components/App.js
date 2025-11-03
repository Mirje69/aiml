import React, { useState, useEffect } from "react";
import { getContract } from "../services/contractService.js";
import { ethers } from "ethers";

function App() {
  const [balance, setBalance] = useState("0");

  useEffect(() => {
    const fetchBalance = async () => {
      const contract = await getContract();
      if (!contract) return;

      const bal = await contract.getBalance();
      setBalance(ethers.formatEther(bal));
    };
    fetchBalance();
  }, []);

  const donate = async () => {
    const contract = await getContract();
    if (!contract) return;

    const tx = await contract.donate({ value: ethers.parseEther("0.01") });
    await tx.wait();
    alert("Donation sent!");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>🚀 Secure Fund Tracker</h1>
      <p>Contract Balance: {balance} ETH</p>
      <button onClick={donate}>Donate 0.01 ETH</button>
    </div>
  );
}

export default App;
