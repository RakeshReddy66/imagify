import express from 'express'
import { registerUser, loginUser, userCredits, paymentrazorpay, verifyRazorpay} from '../controllers/userController.js'
import userAuth from '../middlewares/auth.js'

const userRouter = express.Router()

userRouter.post('/register', registerUser)
userRouter.post('/login', loginUser)
userRouter.get('/credits', userAuth , userCredits)
userRouter.post('/pay-razor', userAuth , paymentrazorpay)
userRouter.post('/verify-razor', verifyRazorpay)


export default userRouter