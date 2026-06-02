const { ethers } = require("hardhat");

async function main() {
  console.log("🔑 Getting Hardhat Accounts and Private Keys...\n");
  
  const accounts = await ethers.getSigners();
  
  for (let i = 0; i < 5; i++) { // Show first 5 accounts
    console.log(`Account ${i + 1}:`);
    console.log(`Address: ${accounts[i].address}`);
    console.log(`Private Key: ${accounts[i].privateKey}`);
    console.log(`Balance: ${await ethers.provider.getBalance(accounts[i].address)} ETH`);
    console.log('---');
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
