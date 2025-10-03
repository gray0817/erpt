// src/lib/api.ts
import axios, {
    AxiosError,
    AxiosResponse,
    InternalAxiosRequestConfig,
} from "axios";

const api = axios.create({
    baseURL: "/api",
    headers: { "Content-Type": "application/json" },
});

// 요청 인터셉터
api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
    // 1) preflight(OPTIONS) 요청에는 토큰 금지
    if ((config.method ?? "get").toLowerCase() === "options") return config;

    // 2) /auth/* 엔드포인트엔 토큰 금지
    const url = config.url ?? "";
    const isAuthEndpoint =
        url.startsWith("/auth/") || url === "/auth/login" || url === "/auth/signup";
    if (isAuthEndpoint) {
        if (config.headers) delete (config.headers as any).Authorization;
        return config;
    }

    // 3) 그 외 요청에는 토큰 부착
    const token = localStorage.getItem("accessToken");
    if (token) {
        config.headers = config.headers ?? {};
        (config.headers as any).Authorization = `Bearer ${token}`;
    }
    return config;
});

// 응답 인터셉터
api.interceptors.response.use(
    (res: AxiosResponse) => res,
    (err: AxiosError) => {
        if ((err.response?.status ?? 0) === 401) {
            localStorage.removeItem("accessToken");
            // 필요 시: window.location.href = "/login";
        }
        return Promise.reject(err);
    }
);

export default api;
