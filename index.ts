import { AgentExecutor, createToolCallingAgent } from "langchain/agents";
import { ChatOpenAI } from "@langchain/openai";
import {
  ChatPromptTemplate,
  MessagesPlaceholder,
} from "@langchain/core/prompts";
import {
  END,
  MessagesAnnotation,
  START,
  StateGraph,
} from "@langchain/langgraph";
import { AIMessage, HumanMessage } from "@langchain/core/messages";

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

const graph = new StateGraph(MessagesAnnotation, {})
  .addNode("nothing", (state) => {
    return state;
  })
  .addNode("agent", async (state) => {
    const res = await executor.invoke(state);
    return {
      messages: [new AIMessage(res.output)],
    };
  })
  .addEdge(START, "nothing")
  .addEdge("nothing", "agent")
  .addEdge("agent", END)
  .compile();

const result = await graph.invoke({
  messages: [new HumanMessage("What is the weather in Tokyo?")],
});

console.log(result);
