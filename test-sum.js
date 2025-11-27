// 测试脚本：调用 sum 工具计算 4 和 9 的和
import { tools } from "./utils.js";

// 直接调用 sum 工具
const result = tools.sum({ a: 4, b: 9 });

console.log("计算结果：");
console.log(JSON.stringify(result, null, 2));

// 提取并显示文本结果
if (result.content && result.content[0] && result.content[0].text) {
  console.log("\n" + result.content[0].text);
}

