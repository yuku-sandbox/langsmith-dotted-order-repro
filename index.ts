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
import { CallbackManager } from "@langchain/core/callbacks/manager";
import { ChatVertexAI } from "@langchain/google-vertexai";

const createStreamingCallbacks = () => {
  const handleLLMNewToken = (text: string) => {
    process.stdout.write(text);
  };

  const handleLLMEnd = () => {
    process.stdout.write("\n===END===\n");
  };

  return {
    handleLLMNewToken,
    handleLLMEnd,
  };
};

const callbacks = createStreamingCallbacks();

const callbackManager = CallbackManager.fromHandlers({
  handleLLMNewToken: callbacks.handleLLMNewToken,
  handleLLMEnd: callbacks.handleLLMEnd,
});

const model = new ChatVertexAI({
  model: "gemini-2.5-flash",
  temperature: 0,
  streaming: true,
  callbacks: callbackManager,
  maxOutputTokens: 2048,
});

const graph = new StateGraph(MessagesAnnotation, {})
  .addNode("nothing", (state) => {
    return state;
  })
  .addNode("agent", async (state) => {
    const agent = createToolCallingAgent({
      llm: model,
      tools: [],
      prompt: ChatPromptTemplate.fromMessages([
        ["system", "You are a helpful assistant."],
        ...state.messages,
        new MessagesPlaceholder("agent_scratchpad"),
      ]),
    });

    const executor = new AgentExecutor({
      agent,
      tools: [],
    });

    const res = await executor.invoke({});
    return {
      messages: [new AIMessage(res.output)],
    };
  })
  .addEdge(START, "nothing")
  .addEdge("nothing", "agent")
  .addEdge("agent", END)
  .compile();

await graph.invoke({
  messages: [new HumanMessage("What is the weather in Tokyo?")],
});
