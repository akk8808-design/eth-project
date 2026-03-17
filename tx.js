const { ethers } = require("ethers");

const provider = new ethers.JsonRpcProvider("https://ethereum-sepolia-rpc.publicnode.com");

async function main() {
    const txHash = "0xec9e58ec3a5ac6a59715b7313217f9dc61b7c3d68d9ec962d42cb4a89baa00c7";

    const tx = await provider.getTransaction(txHash);

    console.log("=== 결과 ===");
    console.log("Nonce:", tx.nonce);
    console.log("To:", tx.to);
    console.log("Value:", ethers.formatEther(tx.value));
}

main().catch(console.error);

