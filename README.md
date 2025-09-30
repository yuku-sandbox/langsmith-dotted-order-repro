# langsmith-dotted-order-repro

Repro for https://github.com/langchain-ai/langchainjs/issues/9077

## Setup

Copy `.env.example` to `.env` and fill keys.

## Run

```
bun run index.ts "Who is the main character in jujutsu kaisen"
```

## Expected output

```
Agent: Yuji Itadori is the main character in Jujutsu Kaisen.

Title: Main Character of Jujutsu Kaisen: Yuji Itadori
```

## Actual output

```
Agent: Yuji Itadori is the main character in Jujutsu Kaisen.

Failed to Failed to send multipart request. Received status [400]: Bad Request. Message: {"error":"Bad request: invalid 'dotted_order': dotted_order must contain at least two parts for child runs for run_id:0c84e859-506a-44f3-9424-5e5fd10e0c75 trace_id:0c84e859-506a-44f3-9424-5e5fd10e0c75 dotted_order:20250930T162253554001Z0c84e859-506a-44f3-9424-5e5fd10e0c75 parent_run_id:a54cdf92-665b-41fd-b328-ac6291b94a7d"}

Context: trace=0c84e859-506a-44f3-9424-5e5fd10e0c75,id=0c84e859-506a-44f3-9424-5e5fd10e0c75
Title: Main Character of Jujutsu Kaisen: Yuji Itadori
Failed to Failed to send multipart request. Received status [400]: Bad Request. Message: {"error":"Bad request: invalid 'dotted_order': dotted_order must contain at least two parts for child runs for run_id:0c84e859-506a-44f3-9424-5e5fd10e0c75 trace_id:0c84e859-506a-44f3-9424-5e5fd10e0c75 dotted_order:20250930T162253554001Z0c84e859-506a-44f3-9424-5e5fd10e0c75 parent_run_id:a54cdf92-665b-41fd-b328-ac6291b94a7d"}

Context: trace=0c84e859-506a-44f3-9424-5e5fd10e0c75,id=0c84e859-506a-44f3-9424-5e5fd10e0c75

```
