const express = require("express");
const { Account } = require("../db.js");
const { authMiddleware } = require("../middleware.js");
const {  mongoose } = require("mongoose");

const router = express.Router();

router.get("/balance",authMiddleware, async (req, res) => {
  const account = await Account.findOne({
    userId: req.userId,
  });
  res.json({
    balance: account.balance,
  });
});

router.post("/transfer", authMiddleware, async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();
  const { amount, to } = req.body;
  const amountNum = Number(amount)

  const account = await Account.findOne({ userId: req.userId }).session(
    session,
  );

  if (!account || account.balance < amountNum) {
    await session.abortTransaction();
    return res.status(400).json({
      message: "Insufficient balance",
    });
  }

  const toAccount = await Account.findOne({ userId: to }).session(session);

  if (!toAccount) {
    await session.abortTransaction();
    return res.status(400).json({
      message: "Invalid account",
    });
  }
  

  await Account.updateOne(
    { userId: req.userId },
    { $inc: { balance: -amountNum } },
  ).session(session);
  await Account.updateOne(
    { userId: to },
    { $inc: { balance: amountNum } },
  ).session(session);

  await session.commitTransaction();
  res.json({
    message: "Transfer successful",
  });
});

module.exports = router;


