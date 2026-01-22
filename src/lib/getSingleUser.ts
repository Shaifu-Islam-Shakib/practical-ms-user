import db from '../db/index.ts';
const getSingleUser = async ({ field='authUserId', id}:{field?:'id'|'authUserId',id:string}) => {
 // const column = field==="id"?user.id:user.authUserId
  let isUserExist
  if (field === 'id') {
    isUserExist = await db.query.user.findFirst({
      where: (user,{ eq }) => eq(user.id, id)
    })
  } else {
    isUserExist = await db.query.user.findFirst({
      where: (user,{ eq }) => eq(user.authUserId, id)
    })
  }
  return isUserExist
}
export default getSingleUser;