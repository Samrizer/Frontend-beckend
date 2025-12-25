import userModel from  '../models/UserModel.mjs';
const createuser = async (req, res) => {

 try{

  let data = req.body;
  const storedUser = await userModel.create(data);
   
  console.log(data)
  
  res.send({status: "ok", data:storedUser}) 

 }
  catch(err) {
 res.send({status: "failed", err});

  }
 
}

export { createuser };