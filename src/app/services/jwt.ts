import jwt from "jsonwebtoken"

type Data = {            // data m obj ata h that have id hence type string
    id : String
}

export function createToken(data : Data){    //encrypt       
    // const jwt = JWT_SECRET

    const token = jwt.sign(data , process.env.JWT_SECRET as string) // three parameters payload that is data and secretkey , option obj here it can be expires-in
    return token;
}

export function verifyToken(token : string){    //verify and decrypt
    try{
        const data = jwt.verify(token, process.env.JWT_SECRET as string);
        return data;
    }
    catch{
        return null;    
    }
}

//humne user id to jwt to madad se encrpy ktke token bnaya then usko cookies me store kiya 
