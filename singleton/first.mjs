import { loggerInstance } from "./logger.mjs"


export default function LogInFirstFile() {
    loggerInstance.printLogCount();
    loggerInstance.printLog('first file');
    loggerInstance.printLogCount();
}