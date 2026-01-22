import db from '../db/index.ts'
import { user } from '../db/schema/index.ts'
import { CreateUserDTO } from '../zod/schemas.ts'
const createUser = async ({ authUserId, name, email, status, address, phone }: CreateUserDTO) => {
  //create new user 
  const [newUser] = await db.insert(user).values({
    authUserId: authUserId,
    name: name,
    email: email,
    status: status, //as 'active' | 'approved' | "disable" | 'block',
    address: address,
    phone: phone
  }).returning()
  return newUser
}
export default createUser

