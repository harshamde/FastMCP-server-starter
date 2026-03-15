import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";

const runner = async () => {
    try {
        const client = new Client({ name: "my-client", version: "1.0.0" });

        const transport = new StreamableHTTPClientTransport(
            new URL("http://localhost:3020/mcp")
        );

        const data = [];

        await client.connect(transport);

        const { tools } = await client.listTools();

        data.push({ tools });

        const { content } = await client.callTool({
            name: tools[0].name,
        });

        data.push({ content });

        console.log(JSON.stringify(data));

        await client.close();
    } catch (error) {
        console.log('Error:', error.message);
    }
}

runner();
