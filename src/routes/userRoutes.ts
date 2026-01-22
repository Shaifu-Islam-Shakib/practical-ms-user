import express from 'express'
import * as userController from '../controller/index.ts'
const router = express.Router()

router.route('/')
  .post(userController.createUser)
export default router;