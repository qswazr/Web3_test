const { config } = require("dotenv")
const { ethers } = require("hardhat")

async function main() {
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
    const [firstAccount, secondAccount] = await ethers.getSigners()

    const fundTx = await fundMe.fund({value: ethers.parseEther("0.001")})
    await fundTx.wait()

    const balance = await ethers.provider.getBalance(fundMe.target)
    console.log(`Balance of FundMe contract: ${balance} `)

    const fundTxSecond = await fundMe.connect(secondAccount).fund({value: ethers.parseEther("0.001")})
    await fundTxSecond.wait()

    const balanceSecond = await ethers.provider.getBalance(fundMe.target)
    console.log(`Balance of FundMe contract: ${balanceSecond} `)

    const  fristAccountBalance = await fundMe.fundersToAmount(firstAccount.address)
    const  secondeAccountBalance = await fundMe.fundersToAmount(secondAccount.address)
    console.log(`Balance of first account: ${fristAccountBalance} `)
    console.log(`Balance of second account: ${secondeAccountBalance} `)


}

async function verifyFundMe(fundMeAddr, args) {
    await hre.run("verify:verify", {
        address: fundMeAddr,
        constructorArguments: args,
    });
}

main().then().catch((error) => {
    console.error(error)
    process.exitCode = 1
})