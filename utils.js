import { initialize } from "./jsons.js";

export const tools = {
  sum({ a, b }) {
    return {
      content: [
        {
          type: "text",
          text: `${a} 和 ${b} 相加结果是： ${a + b}`,
        },
      ],
    };
  },
  initialize(id) {
    return { ...initialize, id };
  },
};
