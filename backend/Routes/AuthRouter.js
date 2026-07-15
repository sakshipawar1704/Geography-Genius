const { login, signup, forgotPassword, resetPassword } = require('../Controllers/AuthController');
const { signupValidation, loginValidation } = require('../Middlewares/AuthValidation');


const router = require('express').Router();


router.post('/login', loginValidation, login);
router.post('/signup', signupValidation, signup);
router.post("/forgotPassword", forgotPassword);
router.post("/resetPassword/:token",resetPassword);

module.exports = router;