const user = require("../Models/users.model");
const {v4 : uuidv4} = require("uuid");
const path = require("path")
const ok=(req,res)=>{
res.send("ok");
}

const view=(req,res)=>{
res.sendFile(path.join(__dirname, "..", "Views", "view.html"));}

const getAllUser= async(req,res)=>{
    const users = await user.find();

res.send(users);
}

const createUser=async(req,res)=>{
  try{
  const newUser = new user(
        {
            id : uuidv4(),
            name : req.body.name,
            age : Number(req.body.age)
    
        }
    )
    await newUser.save();
    res.status(200).json({
        message : "User Created"
    })
  }
  catch(err){
    res.status(404).json(err);
  }
}

const searchUser= async(req,res)=>{
    const oneUser = await user.findOne({
            id : req.params.id
    })
res.status(201).json(oneUser);
}

const updateUser = async (req, res) => {
    try {
        const _user = await user.findOne({ _id: req.params.id });

        if (!_user) {
            return res.status(404).json({ message: "User not found" });
        }

        _user.name = req.body.name;
        _user.age = req.body.age;

        await _user.save();

        res.status(200).json({ message: "User Updated" });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};

const deleteUser= async(req,res)=>{
   await user.deleteOne({
        id : req.params.id
    });
res.status(200).json({
    message : "User Deleted"
})
}

module.exports = {ok,view,createUser,searchUser,deleteUser,updateUser,getAllUser};