export interface LoginRequest {
    email: string
    password: string
    captcha_code: string
    captcha_id: string
    systemUniqueId: string
}

export interface User {
    id: number
    name: string
    email: string
    role: string
    token: string
}

export interface LoginResponse {
    status: boolean
    authenticated: boolean
    message: string
    'meta-data': {
        apiId: string
        version: string
        responsetime: number
        epoch: string
        action: string
        deviceId: string
    }
    data: {
        token: string
        user: {
            id: number
            name: string
            email: string
            role: 'SUPER_ADMIN' | 'VENDOR'
        }
    }
}

export interface CaptchaData {
    captcha_id: string
    captcha_code: string
}

export interface CaptchaResponse {
    status: boolean
    message: string
    data: CaptchaData
}
