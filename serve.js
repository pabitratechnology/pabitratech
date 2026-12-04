const http = require('http');
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const { sendFormEmail } = require('./server/mailer');

const PORT = Number(process.env.PORT || 8080);

const MIME_TYPES = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'text/javascript',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.webp': 'image/webp',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.json': 'application/json',
    '.woff2': 'font/woff2'
};

const server = http.createServer((req, res) => {
    // Parse the pathname and remove query/hash values
    const requestUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    const decodedPath = decodeURIComponent(requestUrl.pathname);

    // Nodemailer form submission API
    if (decodedPath === '/api/send-mail') {
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
        res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept, X-Requested-With');
        res.setHeader('Content-Type', 'application/json');

        if (req.method === 'OPTIONS') {
            res.statusCode = 204;
            return res.end();
        }
        if (req.method !== 'POST') {
            res.statusCode = 405;
            return res.end(JSON.stringify({ ok: false, error: 'Method Not Allowed' }));
        }

        let body = '';
        req.on('data', chunk => {
            body += chunk;
            if (body.length > 1e6) req.destroy();
        });
        req.on('end', async () => {
            try {
                let payload = {};
                const ct = (req.headers['content-type'] || '').toLowerCase();
                if (ct.includes('application/json')) {
                    payload = body ? JSON.parse(body) : {};
                } else {
                    const params = new URLSearchParams(body);
                    for (const [k, v] of params.entries()) payload[k] = v;
                }
                await sendFormEmail(payload);
                res.statusCode = 200;
                res.end(JSON.stringify({ ok: true, message: 'Thank you! Your message has been sent to our team.' }));
            } catch (err) {
                console.error('Mailer error:', err.message);
                res.statusCode = 500;
                res.end(JSON.stringify({ ok: false, error: err.message || 'Failed to send email.' }));
            }
        });
        return;
    }

    // Resolve local path from clean URL structure
    let relativePath = decodedPath === '/' ? 'index.html' : decodedPath.slice(1);
    if (relativePath.endsWith('/')) {
        relativePath = path.join(relativePath, 'index.html');
    }
    let filePath = path.join(__dirname, relativePath);

    // If path is a folder, check for index.html inside it
    try {
        if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
            filePath = path.join(filePath, 'index.html');
        }
    } catch (e) { }

    fs.readFile(filePath, (err, data) => {
        if (err) {
            if (err.code === 'ENOENT') {
                res.statusCode = 404;
                res.end('Not Found: ' + relativePath);
            } else {
                res.statusCode = 500;
                res.end('Internal Server Error: ' + err.code);
            }
        } else {
            const ext = path.extname(filePath).toLowerCase();
            const contentType = MIME_TYPES[ext] || 'application/octet-stream';
            res.setHeader('Content-Type', contentType);
            res.setHeader('Cache-Control', 'no-store');
            const acceptEncoding = req.headers['accept-encoding'] || '';
            if (/\bgzip\b/i.test(acceptEncoding) && /\.(html|css|js|svg|json)$/i.test(ext)) {
                res.setHeader('Content-Encoding', 'gzip');
                res.end(zlib.gzipSync(data));
            } else {
                res.end(data);
            }
        }
    });
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/`);
});
