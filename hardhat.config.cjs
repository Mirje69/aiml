require("@nomiclabs/hardhat-waffle");

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: "0.8.18",
  paths: {
    artifacts: "./blockchain-artifacts"
  },
  networks: {
    hardhat: {}
  }
};
