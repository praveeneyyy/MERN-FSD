class AppError extends Error {
    constructor(statusCode, message) {
        super(message);
        this.statusCode = statusCode;
    }
}

function notFoundHandler(req, res) {
    res.status(404).json({
        message: `Route not found: ${req.method} ${req.originalUrl}`,
    });
}

function errorHandler(err, _req, res, _next) {
    // Malformed JSON body from express.json()
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        return res.status(400).json({ message: 'Malformed JSON payload' });
    }

    // Explicit application errors (400, 404, 409, etc.)
    if (err instanceof AppError) {
        return res.status(err.statusCode).json({ message: err.message });
    }

    // Invalid MongoDB ObjectId cast error
    if (err.name === 'CastError') {
        return res.status(400).json({ message: 'Invalid MongoDB ID' });
    }

    // Mongoose schema validation error
    if (err.name === 'ValidationError') {
        const messages = Object.values(err.errors).map((e) => e.message);
        return res.status(400).json({ message: messages.join('; ') });
    }

    // MongoDB duplicate key error (unique email index)
    if (err.code === 11000) {
        return res.status(409).json({ message: 'Email already exists' });
    }

    console.error('Unexpected error:', err);
    return res.status(500).json({ message: 'Internal server error' });
}

module.exports = {
    AppError,
    notFoundHandler,
    errorHandler,
};