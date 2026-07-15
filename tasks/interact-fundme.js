const { task } = require("hardhat/config");

task("interact-fundme","test").addParam("address","fundme contract address").setAction(async(taskArgs, hre) => {

    const fundMeFactory =
            await ethers.getContractFactory("FundMe")
    const fundMe = await fundMeFactory.attach(taskArgs.address)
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

})