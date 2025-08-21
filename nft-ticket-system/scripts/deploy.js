import { ethers } from "hardhat";

async function main() {
  const TicketNFT = await ethers.getContractFactory("TicketNFT");
  const ticket = await TicketNFT.deploy("ipfs://baseURI/");

  await ticket.waitForDeployment(); // new in ethers v6
  console.log("TicketNFT deployed to:", await ticket.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
