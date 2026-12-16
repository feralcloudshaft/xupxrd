// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { Request } from 'express'

declare global {
    namespace Express {
        interface Request {
            user?: {
                id: string
                username: string
                email: string
                isAdmin: boolean
            }
        }
    }
}
