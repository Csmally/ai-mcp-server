import { tools } from "./utils.js";
import { toolList } from "./jsons.js";
import { createInterface } from "node:readline";

const readline = createInterface({
  input: process.stdin,
  output: process.stdout,
});

readline.on("line", (data) => {
  if (data.trim()) {
    const req = JSON.parse(data);
    // 判断是请求还是通知
    if (req.method) {
      // 这是请求或通知
      if (req.id !== undefined) {
        // 这是请求，需要响应
        let result;
        switch (req.method) {
          case "initialize":
            result = tools.initialize(req.id);
            break;
          case "tools/list":
            result = { ...toolList, id: req.id };
            break;
          case "tools/call":
            const res = tools[req.params.name](req.params.arguments);
            result = { jsonrpc: "2.0", id: req.id, result: res };
            break;
          default:
            result = {
              jsonrpc: "2.0",
              id: req.id,
              error: { code: -32601, message: "方法不存在" },
            };
            break;
        }
        process.stdout.write(JSON.stringify(result) + "\n");
      } else {
        // 这是响应，MCP服务器通常不需要处理响应
        // 但我们可以记录日志
      }
    }
  }
});
