const jwt = require("jsonwebtoken");

async function authArtist(req,res,next){
    let token = req.cookies.token;
    if (!token && req.headers.authorization && req.headers.authorization.startsWith("Bearer ")) {
        token = req.headers.authorization.split(" ")[1];
    }
    
    if(!token){
        return res.status(401).json({ message: "Unauthorized: No token provided" });
    }

    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        if(decoded.role !== "artist" && decoded.role !== "admin"){
            return res.status(403).json({ message: "Unauthorized: Not an artist" });
        }
        req.user = decoded;
        next();
    }catch(error){
        return res.status(401).json({ message: "Unauthorized: Invalid or expired token" });
    }
}
async function authUser(req,res,next){
    let token = req.cookies.token;
    if (!token && req.headers.authorization && req.headers.authorization.startsWith("Bearer ")) {
        token = req.headers.authorization.split(" ")[1];
    }

    if(!token){
        return res.status(401).json({ message: "Unauthorized: No token provided" });
    }

    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        if(decoded.role !=="user" && decoded.role !=="artist"){
            return res.status(403).json({message:"You don't have permission to perform this action"});
        }
        req.user = decoded;
        next();
    }catch(error){
        return res.status(401).json({ message: "Unauthorized: Invalid or expired token" });
    }
}


module.exports = {authArtist,authUser};