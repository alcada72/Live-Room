import fs from "node:fs";
import env from "./shared/env.js";
import { dirname } from "node:path";
import server from "./app.js";

const PORT = env.PORT;

server.listen(PORT, () => console.log("Servidor rodando em http://localhost:" + PORT));
