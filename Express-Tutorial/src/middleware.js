
// a simple middleware that consoles time for each endpoint hit
const requestTimeLogger = (req, res, next) => {
    const timestamp = new Date().toISOString();

    console.log(`${timestamp} from ${req.method} to ${req.url}`)
    next();
}

module.exports = requestTimeLogger