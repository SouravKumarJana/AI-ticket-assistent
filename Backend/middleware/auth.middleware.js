import jwt from "jsonwebtoken";

export const authentication = async(req, res, next) =>{
    const token = req.cookies?.token || req.headers.authorization?.split(" ")[1];

    if(!token){
        return res.status(401).json({error: "Access denied. Token is not found"})
    }

    try {
        const decodedInfo = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decodedInfo;
        next()
    } catch (error) {
        res.status(401).json({error: "Invalid User. Token not found"})
    }
}
