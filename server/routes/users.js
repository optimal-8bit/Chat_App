// routes/users.js
const express = require('express');
const router = express.Router();
const userController = require("../controllers/userController");
const { protect } = require('../middleware/authMiddleware');


router.get('/profile',protect,userController.getMe);



router.post('/register', userController.register);

router.post('/login', userController.login);
router.patch('/password',protect,userController.updatePassword);


router.patch('/profile', protect,(req, res) => {
  res.status(201).json(req.body);
});
router.get('/contacts', protect,(req, res) => {
  res.json({ users: [] });
});

module.exports = router;

