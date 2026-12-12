import fs from "node:fs";
import path from "node:path";
import morgan  from "morgan";

const __dirman = path.resolve();



export function attachRouterWithLogger (app,routerPath,router,logFilename){
    const logsDirectory = path.resolve(__dirman,"./src/loggers");
    // the folder is git-ignored, so a fresh clone does not have it and
    // createWriteStream would fail with ENOENT before the server starts
    fs.mkdirSync(logsDirectory, { recursive: true });

    const logStream = fs.createWriteStream(
        path.join(logsDirectory, logFilename),
        {flags:"a"}, //معناه Append، يعني يضيف البيانات الجديدة في نهاية الملف بدل ما يمسح البيانات القديمة.
    );

  app.use(
  routerPath,
  morgan("combined", { stream: logStream }),  // الملف
  morgan("dev"),                               // الـ console
  router,
);
}