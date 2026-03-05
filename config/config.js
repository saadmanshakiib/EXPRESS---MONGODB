require("dotenv").config();

const dev = {
    app : {
       port : process.env.PORT || 4000 
    },
    db : {
        url : process.env.DBURL || "mongodb://127.0.0.1:27017/userDemoDB"
    }

}

module.exports = dev