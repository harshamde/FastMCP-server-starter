import { FastMCP, FastMCPSessionAuth } from "fastmcp";
import { connect, set } from "mongoose";
import { MCP_APP_NAME, MCP_APP_VERSION, MONGO_URI, NODE_ENV, PORT } from "./config/index.js";
import { IMCPConfig } from "./interfaces/common.inteface.js";
import { tools } from "./tools/index.js";
import { logger } from "./utils/logger.js";

export class MCPServer {
    private env: string;
    private mcpServerConfig: IMCPConfig;
    private server: FastMCP<FastMCPSessionAuth>;

    constructor() {
        this.env = NODE_ENV || 'development';
        this.mcpServerConfig = this.getMCPConfig();
        this.server = this.initializeMCPServer();
        this.loadAvailableTools();
    }

    public async start() {
        await this.connectToDatabase();

        await this.server.start({
            transportType: "httpStream",
            httpStream: { port: this.mcpServerConfig.port },
        });

        // logger.info(`==================================`);
        logger.info(`========== ${this.mcpServerConfig.name} ==========`);
        logger.info(`🚀 Server started on the port ${this.mcpServerConfig.port}`);
        logger.info(`==================================`);
    }

    private getMCPConfig() {
        return {
            name: MCP_APP_NAME,
            version: MCP_APP_VERSION,
            port: PORT || 3000,
        };
    }

    private initializeMCPServer() {
        return new FastMCP({
            name: this.mcpServerConfig.name,
            version: this.mcpServerConfig.version,
            logger,
        });
    }

    private loadAvailableTools() {
        logger.info(`==================================`);
        tools.forEach(tool => {
            this.server.addTool(tool);
            logger.info(`==> Tool Loaded: ${tool.name}`);
        });
        logger.info(`==================================`);
    }

    private async connectToDatabase() {
        try {
            this.env === 'development' && set('debug', true);
            await connect(MONGO_URI);
            logger.info(`======== Connected To DB =========`);
        } catch (error) {
            logger.error(`${error} | Failed To connect to db`);
        }
    }
}
