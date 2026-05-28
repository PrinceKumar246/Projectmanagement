import {ApiResponse} from "../utils/api-response.js";
import { asyncHandler } from "../utils/async-handler.js";


/** 
const healthcheck = async (req, res ,next)=>{
    try{
        const user =  await getUserFromDB();
        res 
          .status(200)
          .json(new ApiResponse(200, {Message: "Server is running"}));
    } catch(error){
        next(error);
    }
} ;

*/
const healthcheck = asyncHandler(async(req,res)=>{
    res.status(200).json(new ApiResponse(200,{
        Message: "Server is still running"
    }));
});
export {healthcheck};