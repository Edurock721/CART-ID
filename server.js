const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const publicFiles = new Map([
    ['/', 'index.html'],
    ['/index.html', 'index.html'],
    ['/app.js', 'app.js'],
    ['/supabase-config.js', 'supabase-config.js'],
    ['/style.css', 'style.css'],
    ['/manifest.webmanifest', 'manifest.webmanifest'],
    ['/test_index.html', 'test_index.html'],
    ['/test_index2.html', 'test_index2.html'],
    ['/assets/icons/idcard-icon.svg', 'assets/icons/idcard-icon.svg']
]);

const contentTypes = new Map([
    ['.html', 'text/html; charset=utf-8'],
    ['.js', 'text/javascript; charset=utf-8'],
    ['.css', 'text/css; charset=utf-8'],
    ['.webmanifest', 'application/manifest+json; charset=utf-8'],
    ['.svg', 'image/svg+xml']
]);

const server = http.createServer((request, response) => {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
        response.writeHead(405, { Allow: 'GET, HEAD' });
        response.end('Method not allowed');
        return;
    }

    let pathname;
    try {
        pathname = new URL(request.url, 'http://localhost').pathname;
    } catch (error) {
        response.writeHead(400);
        response.end('Bad request');
        return;
    }

    const relativePath = publicFiles.get(pathname);
    if (!relativePath) {
        response.writeHead(404);
        response.end('Not found');
        return;
    }

    const filePath = path.join(__dirname, relativePath);
    fs.readFile(filePath, (error, content) => {
        if (error) {
            console.error(`Could not read public file "${relativePath}":`, error);
            response.writeHead(500);
            response.end('Internal server error');
            return;
        }

        response.writeHead(200, {
            'Content-Length': content.length,
            'Content-Type': contentTypes.get(path.extname(filePath)) || 'application/octet-stream',
            'X-Content-Type-Options': 'nosniff'
        });
        response.end(request.method === 'HEAD' ? undefined : content);
    });
});

const port = Number(process.env.PORT || 8000);
server.listen(port, '127.0.0.1', () => {
    console.log(`UPTBAL CART-ID available at http://127.0.0.1:${port}`);
});
