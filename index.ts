import { AgentExecutor, createToolCallingAgent } from "langchain/agents";
import { ChatOpenAI } from "@langchain/openai";
import {
  ChatPromptTemplate,
  MessagesPlaceholder,
} from "@langchain/core/prompts";

const model = new ChatOpenAI({ model: "gpt-4o-mini", temperature: 0 });
const agent = createToolCallingAgent({
  llm: model,
  tools: [],
  prompt: ChatPromptTemplate.fromMessages([
    ["system", "You are a helpful assistant."],
    new MessagesPlaceholder("agent_scratchpad"),
  ]),
});

const executor = new AgentExecutor({
  agent,
  tools: [],
});

const result = await executor.invoke({
  input: "What is the weather in Tokyo?",
});

console.log(result);
