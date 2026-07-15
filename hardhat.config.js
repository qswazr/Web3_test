const { InfuraProvider } = require("ethers");

require("@chainlink/env-enc").config();
require("@nomicfoundation/hardhat-ethers");
require("@nomicfoundation/hardhat-verify");
require("./tasks/deploy-fundme.js");
require("./tasks/interact-fundme.js");

const URL=process.env.SEPOLIA_URL
const PRIVATE_KEY=process.env.PRIVATE_KEY
const ETHERSCAN_API_KEY=process.env.ETHERSCAN_API_KEY
const PRIVATE_KEY_1=process.env.PRIVATE_KEY_1




/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
    networks: {
      sepolia: {
        url: URL,
        accounts: [PRIVATE_KEY, PRIVATE_KEY_1],
        chainId: 11155111
      }
    },
    etherscan: {
    // Etherscan API V2：直接填写一个统一的 Key
    apiKey: ETHERSCAN_API_KEY,
  },
    solidity: "0.8.28"
};