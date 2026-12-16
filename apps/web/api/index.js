// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
// Vercel function: serves the Express API from apps/api.
// `npm run build:vercel` compiles apps/api/dist before this file is bundled.
import api from '../../api/dist/app.js'

export default api.default
