import { cleanEnv, port, str } from 'envalid';

const validateEnv = () => {
    cleanEnv(process.env, {
        NODE_ENV: str(),
        PORT: port(),
        MONGO_URI: str(),
        MCP_APP_NAME: str(),
        MCP_APP_VERSION: str(),
    });
};

export default validateEnv;
