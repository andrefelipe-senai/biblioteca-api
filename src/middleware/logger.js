export default function(req, res, next) {
    const start = Date.now();
    res.on('finish', () => {
        const duration = Date.now() - start;
        const message = `[LOG] ${req.method} ${req.url} - Status: ${res.statusCode} (${duration}ms)`;
        console.log(message);
    });

    next();
}