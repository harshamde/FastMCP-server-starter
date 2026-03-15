import { config } from 'dotenv';
import { IAnyInterface } from '../interfaces/common.inteface.js';
config({ path: `.env.${process.env.NODE_ENV || 'development'}.local`, quiet: true });

export const {
    NODE_ENV,
    PORT,
    LOG_DIR,
    MONGO_URI,
    MCP_APP_NAME,
    MCP_APP_VERSION,
} = process.env as IAnyInterface;
