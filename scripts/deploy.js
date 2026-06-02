const hre = require("hardhat");

async function main() {
  const ChatApp = await hre.ethers.getContractFactory("ChatApp");
  const chatApp = await ChatApp.deploy();

  // Wait for deployment confirmation (v3 syntax)
  await chatApp.waitForDeployment();

  // Get deployed contract address
  const address = await chatApp.getAddress();
  console.log(`✅ Contract deployed successfully!`);
  console.log(`📍 Contract Address: ${address}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
