import { loggerInstance } from "./logger.mjs"


export default function LogInSecondFile() {
    console.log("loggerInstance:", loggerInstance);
    loggerInstance.printLogCount();
    loggerInstance.printLog('second file');
    loggerInstance.printLogCount();
}