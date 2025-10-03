import api from "./api";

export type SignupReq = {
    companyName: string;
    bizNo: string;
    fiscalPeriod: "MONTH" | "QUARTER";
    email: string;
    password: string;
};

export async function signup(body: SignupReq) {
    const { data } = await api.post("/api/auth/signup", body);
    return data; // { userId: number } 형태라고 가정
}

export async function login(params: { companyId: number; email: string; password: string; }) {
    const { data } = await api.post("/api/auth/login", params);
    // { accessToken: string } 라고 가정
    localStorage.setItem("accessToken", data.accessToken);
    return data;
}

export async function getHealth() {
    const { data } = await api.get("/api/health");
    return data;
}
