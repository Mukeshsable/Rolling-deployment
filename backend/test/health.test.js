
const test = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");

const app = require("../server");

test("Health endpoint should return healthy", async () => {

    const server = app.listen(0, "127.0.0.1");

    await new Promise(resolve => server.once("listening", resolve));

    const port = server.address().port;

    try {
        const result = await new Promise((resolve, reject) => {

            http.get(`http://127.0.0.1:${port}/health`, response => {
                let body = "";

                response.on("data", chunk => body += chunk);

                response.on("end", () => {
                    resolve({
                        statusCode: response.statusCode,
                        body
                    });
                });
            }).on("error", reject);
        });

        assert.equal(result.statusCode, 200);

        assert.deepEqual(JSON.parse(result.body), {
            status: "healthy"
        });

    } finally {
        await new Promise(resolve => server.close(resolve));
    }
});

