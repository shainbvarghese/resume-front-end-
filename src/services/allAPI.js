
import { commonApi } from "./commonAPI";
import { serverURL } from "./serverURL";


//Adding resume
export const addResumeAPI=async(reqBody)=>{
    return await commonApi("post",`${serverURL}/resumes`,reqBody)
}

//add history
export const addResumeHistoryAPI=async(reqBody)=>{
    return await commonApi("post",`${serverURL}/history`,reqBody)
}

export const getHistoryAPI=async()=>{
    return await commonApi("get",`${serverURL}/history`,"")
}

export const deleteHistoryAPI=async(id)=>{
    return await commonApi("delete",`${serverURL}/history/${id}`,"")
}
// get a resume from history:get 
export const getAResumeapi=async()=>{
    return await commonApi("get",`${serverURL}/history /${id}`,"")
}

// update resume :pur
export const updateResumeAPI=async(id,reqBody)=>{
    return await commonApi("put",`${serverURL}/resumes/${id}`,reqBody)
}