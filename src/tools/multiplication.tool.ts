import { FastMCPSessionAuth, Tool } from 'fastmcp';
import z from 'zod';
import { logger } from '../utils/logger.js';

const parameters = z.object({
    x: z.number(),
    y: z.number(),
});

const tool = { name: 'multiplication', description: 'Multiplies two numbers' };

export const multiplicationTool: Tool<FastMCPSessionAuth> = {
    name: tool.name,
    description: tool.description,
    parameters: parameters,
    execute: async (params) => {
        const { x, y } = parameters.parse(params);

        const result = x * y;

        logger.info(JSON.stringify({ tag: 'Tool executed', toolName: tool.name, params, result }));

        return String(result);
    },
};
