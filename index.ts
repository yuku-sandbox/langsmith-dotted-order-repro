import {
  END,
  MessagesAnnotation,
  START,
  StateGraph,
} from "@langchain/langgraph";
import {
  AIMessage,
  HumanMessage,
  SystemMessage,
} from "@langchain/core/messages";
import { ChatOpenAI } from "@langchain/openai";

const model = new ChatOpenAI({
  model: "gpt-4o-mini",
  temperature: 0,
});

/**
 * Generates a agent response
 */
const agentNode = async (state: typeof MessagesAnnotation.State) => {
  const res = await model.invoke([
    new SystemMessage("You are a helpful assistant."),
    ...state.messages,
  ]);
  return {
    messages: [new AIMessage(res.text)],
  };
};

/**
 * Generates a short title in the background
 */
const asyncNode = async (state: typeof MessagesAnnotation.State) => {
  const messages = state.messages.map((m) => m.text).join("\n\n");

  // Simulate the situation where child LLM call runs in background after the parent graph ends
  void Bun.sleep(5000)
    .then(() =>
      model.invoke(
        "Generates a short title for the following conversation. Do not include any other text than the title.\n\n" +
          messages
      )
    )
    .then((res) => {
      // Will save to DB in real application
      console.log("Title: ", res.text);
    });

  return {
    messages: [],
  };
};

const graph = new StateGraph(MessagesAnnotation, {})
  .addNode("agent", agentNode)
  .addNode("async", asyncNode)
  .addEdge(START, "agent")
  .addEdge("agent", "async")
  .addEdge("async", END)
  .compile();

const res = await graph.invoke({
  messages: [new HumanMessage(Bun.argv[2] ?? "hello")],
});

console.log("Agent:", res.messages.at(-1)?.text);
console.log("");
