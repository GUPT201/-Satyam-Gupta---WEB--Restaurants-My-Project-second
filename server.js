const http = require('http');
const fs = require('fs');
const path = require('path');
const { createCanvas } = require('canvas');

const PORT = process.env.PORT || 3002;

// Create HTTP server
const server = http.createServer((req, res) => {
    console.log(`Request received: ${req.method} ${req.url}`);
    
    // Set CORS headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    
    // Handle preflight requests
    if (req.method === 'OPTIONS') {
        res.writeHead(200);
        res.end();
        return;
    }
    
    // Route handling
    if (req.url === '/' || req.url === '/index.html') {
        serveStaticFile(res, 'index.html', 'text/html');
    } else if (req.url === '/api/hello') {
        handleHelloAPI(req, res);
    } else if (req.url === '/api/generate-samosa') {
        handleSamosaGeneration(req, res);
    } else if (req.url === '/api/generate-paneer-butter-masala') {
        handlePaneerButterMasalaGeneration(req, res);
    } else if (req.url.startsWith('/public/') || req.url.startsWith('/image/')) {
        const filePath = req.url.substring(1); // Remove leading slash
        const ext = path.extname(filePath);
        const contentType = getContentType(ext);
        serveStaticFile(res, filePath, contentType);
    } else {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Not Found', message: 'The requested resource was not found' }));
    }
});

// Function to serve static files
function serveStaticFile(res, filePath, contentType) {
    const fullPath = path.join(__dirname, filePath);
    
    fs.readFile(fullPath, (err, data) => {
        if (err) {
            if (err.code === 'ENOENT') {
                res.writeHead(404, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: 'File not found', message: `File ${filePath} does not exist` }));
            } else {
                res.writeHead(500, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: 'Server error', message: err.message }));
            }
        } else {
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(data);
        }
    });
}

// API endpoint handler
function handleHelloAPI(req, res) {
    if (req.method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ 
            message: 'Hello from Node.js Server!',
            timestamp: new Date().toISOString(),
            status: 'success'
        }));
    } else {
        res.writeHead(405, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Method not allowed' }));
    }
}

// Helper function to get content type based on file extension
function getContentType(ext) {
    const contentTypes = {
        '.html': 'text/html',
        '.css': 'text/css',
        '.js': 'text/javascript',
        '.json': 'application/json',
        '.png': 'image/png',
        '.jpg': 'image/jpeg',
        '.gif': 'image/gif',
        '.svg': 'image/svg+xml'
    };
    return contentTypes[ext] || 'application/octet-stream';
}

// Samosa image generation handler
function handleSamosaGeneration(req, res) {
    if (req.method === 'GET') {
        try {
            // Create canvas for samosa image
            const width = 400;
            const height = 300;
            const canvas = createCanvas(width, height);
            const ctx = canvas.getContext('2d');

            // Draw background
            ctx.fillStyle = '#f8f8f8';
            ctx.fillRect(0, 0, width, height);

            // Draw samosa shape (triangle with rounded corners)
            ctx.fillStyle = '#e67e22'; // Golden brown color for samosa
            ctx.strokeStyle = '#d35400';
            ctx.lineWidth = 2;

            // Draw samosa body (triangle shape)
            ctx.beginPath();
            ctx.moveTo(200, 50);
            ctx.lineTo(100, 250);
            ctx.lineTo(300, 250);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            // Add texture/details to make it look like a samosa
            ctx.fillStyle = '#f39c12';
            ctx.beginPath();
            ctx.arc(200, 150, 60, 0, Math.PI * 2);
            ctx.fill();

            // Add some shading
            ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
            ctx.beginPath();
            ctx.moveTo(200, 50);
            ctx.lineTo(150, 200);
            ctx.lineTo(100, 250);
            ctx.closePath();
            ctx.fill();

            // Add some crispy texture lines
            ctx.strokeStyle = '#e67e22';
            ctx.lineWidth = 1;
            for (let i = 0; i < 5; i++) {
                ctx.beginPath();
                ctx.moveTo(150 + i * 10, 100);
                ctx.lineTo(180 + i * 10, 200);
                ctx.stroke();
            }

            // Convert canvas to buffer and send as PNG
            const buffer = canvas.toBuffer('image/png');
            res.writeHead(200, {
                'Content-Type': 'image/png',
                'Content-Length': buffer.length,
                'Cache-Control': 'no-cache, no-store, must-revalidate',
                'Pragma': 'no-cache',
                'Expires': '0'
            });
            res.end(buffer);
            
        } catch (error) {
            console.error('Error generating samosa image:', error);
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Failed to generate image', message: error.message }));
        }
    } else {
        res.writeHead(405, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Method not allowed' }));
    }
}

// Paneer Butter Masala image generation handler
function handlePaneerButterMasalaGeneration(req, res) {
    if (req.method === 'GET') {
        try {
            // Create canvas for Paneer Butter Masala image
            const width = 400;
            const height = 300;
            const canvas = createCanvas(width, height);
            const ctx = canvas.getContext('2d');

            // Draw background
            ctx.fillStyle = '#f8f8f8';
            ctx.fillRect(0, 0, width, height);

            // Draw a bowl
            ctx.fillStyle = '#d3d3d3'; // Light gray for bowl
            ctx.beginPath();
            ctx.ellipse(200, 200, 150, 100, 0, 0, Math.PI * 2);
            ctx.fill();

            // Draw paneer cubes
            ctx.fillStyle = '#f0f0f0'; // Light color for paneer
            for (let i = 0; i < 5; i++) {
                const x = 150 + Math.random() * 100;
                const y = 150 + Math.random() * 100;
                const size = 15 + Math.random() * 10;
                ctx.fillRect(x, y, size, size);
            }

            // Draw gravy
            ctx.fillStyle = '#ff6347'; // Tomato color for gravy
            ctx.beginPath();
            ctx.ellipse(200, 200, 140, 90, 0, 0, Math.PI * 2);
            ctx.fill();

            // Add some texture to the gravy
            ctx.fillStyle = '#ff4500'; // Darker red for texture
            for (let i = 0; i < 20; i++) {
                const x = 100 + Math.random() * 200;
                const y = 150 + Math.random() * 100;
                ctx.beginPath();
                ctx.arc(x, y, 2, 0, Math.PI * 2);
                ctx.fill();
            }

            // Convert canvas to buffer and send as PNG
            const buffer = canvas.toBuffer('image/png');
            res.writeHead(200, {
                'Content-Type': 'image/png',
                'Content-Length': buffer.length,
                'Cache-Control': 'no-cache, no-store, must-revalidate',
                'Pragma': 'no-cache',
                'Expires': '0'
            });
            res.end(buffer);
            
        } catch (error) {
            console.error('Error generating Paneer Butter Masala image:', error);
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Failed to generate image', message: error.message }));
        }
    } else {
        res.writeHead(405, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Method not allowed' }));
    }
}

// Start the server
server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log('Press Ctrl+C to stop the server');
});

// Handle graceful shutdown
const shutdown = () => {
    console.log('\nShutting down server gracefully...');
    server.close((err) => {
        if (err) {
            console.error('Error during server shutdown:', err);
            process.exit(1);
        }
        console.log('Server stopped');
        process.exit(0);
    });
};

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
