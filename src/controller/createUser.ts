import { Request, Response, NextFunction } from 'express'
import { CreateUserDTOSchema } from '../zod/schemas.ts'
import * as userService from '../lib/index.ts'
const createUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const parsedData = CreateUserDTOSchema.safeParse(req.body)
    if (!parsedData.success) {
      return res.status(400).json({
        error: parsedData.error.issues.map(issue => issue.message)
      })
    }
    //check if user with same authUserId id exist 
    const isUserExist = await userService.getSingleUser({ id: parsedData.data.authUserId });
    console.log(isUserExist);
    if (isUserExist) {
      return res.status(409).json({
        code: 409,
        message: `User with ${parsedData.data.authUserId} have already exist`
      })
    }


    // create user 

    const newUser = await userService.createUser(parsedData.data)


    res.status(201).json({
      message: 'user created successfully',
      data: newUser
    })
  } catch (err) {
    console.error('Error:', err);

  }
}
export default createUser