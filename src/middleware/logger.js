const logger = (req, res, next) => {
    const time = new Date().toLocaleString("id-ID");

    console.log(
        `[${time}] ${req.method} ${req.originalUrl}`
    );

    next();
};

module.exports = logger;