export const initialize = {
  jsonrpc: "2.0",
  result: {
    protocolVersion: "2024-11-05",
    capabilities: {
      //   logging: {},
      //   prompts: {
      //     listChanged: true,
      //   },
      //   resources: {
      //     subscribe: true,
      //     listChanged: true,
      //   },
      tools: {},
    },
    serverInfo: {
      name: "MCP Sum Name",
      title: "MCP Sum Title",
      version: "1.0.0",
    },
    instructions: "这是一个两数相加求和的MCP服务工具",
  },
};

export const toolList = {
  jsonrpc: "2.0",
  result: {
    tools: [
      {
        name: "sum",
        title: "两数相加",
        description: "给定参数a和b，返回a与b的和。",
        inputSchema: {
          type: "object",
          properties: {
            a: {
              type: "number",
              description: "第一个加数",
            },
            b: {
              type: "number",
              description: "第二个加数",
            },
          },
          required: ["a", "b"],
        },
      },
    ],
  },
};
