import api from "./axiosClient";
export const getRequests=(role)=>api.get(role==="ADMIN"?"/requests":"/requests/my");
export const getRequest=id=>api.get("/requests/"+encodeURIComponent(id));
export const createRequest=body=>api.post("/requests",body);
export const editRequest=(id,body)=>api.patch("/requests/"+encodeURIComponent(id),body);
export const submitRequest=id=>api.patch("/requests/"+encodeURIComponent(id)+"/submit");
export const cancelRequest=id=>api.patch("/requests/"+encodeURIComponent(id)+"/cancel");
export const discardRequest=id=>api.delete("/requests/"+encodeURIComponent(id));
export const decideRequest=(id,body)=>api.patch("/requests/"+encodeURIComponent(id)+"/status",body);
