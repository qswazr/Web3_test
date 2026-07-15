const { task } = require("hardhat/config");

task("deploy-fundme").setAction(async(taskArgs, hre) => {
    const fundMeFactory =
            await ethers.getContractFactory("FundMe")
    
        const fundMe =
            await fundMeFactory.deploy(300)
    
        // 等待合约完成部署
        await fundMe.waitForDeployment()
        
        console.log(
            `contract has been deployed to: , contract address is ${fundMe.target}`
        );
    
        if(hre.network.config.chainId == 11155111 && process.env.ETHERSCAN_API_KEY) {
            console.log("Waiting for Etherscan verification...")
            await fundMe.deploymentTransaction().wait(5)
            await new Promise((resolve) => setTimeout(resolve, 30000))
            await verifyFundMe(fundMe.target, [300])
        } else {
            console.log("Verification skipped...")
        }
} )
async function verifyFundMe(fundMeAddr, args) {
    await hre.run("verify:verify", {
        address: fundMeAddr,
        constructorArguments: args,
    });
}

module.exports = {}