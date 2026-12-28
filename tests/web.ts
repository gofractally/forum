import { run } from "./spec";
import "./components/replies.test.tsx";
import "./hooks/use-connection.test.ts";
import "./hooks/use-forum.test.ts";
import "./lib/community-form.test.ts";
import "./lib/handed-link.test.ts";
import "./lib/moderation.test.ts";
import "./lib/own-chrome.test.ts";
import "./lib/quiet.test.ts";
import "./lib/quote.test.ts";
import "./lib/rendered.test.ts";
import "./lib/replies.test.ts";

await run();
