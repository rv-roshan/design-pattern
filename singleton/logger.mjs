class Logger {
    #logCount = 0;
    constructor() {
    }
    printLog(message) {
        console.log("Log Printed", message);
        this.#logCount++;
    }
    printLogCount() {
        console.log("Total Log is: ", this.#logCount);
    }
}
const loggerInstance = new Logger();
Object.freeze(loggerInstance);

export { loggerInstance }