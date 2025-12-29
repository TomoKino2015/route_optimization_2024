const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');
const url = require('url');

const port = Number(process.env.PORT) || 3000;
const publicDir = path.join(__dirname, '..', 'public');

const webhookEndpoints = {
  test: 'https://tomo.app.n8n.cloud/webhook-test/768d6c53-8d3c-4d4a-9f0c-aad877fb2091',
  prod: 'https://tardan.app.n8n.cloud/webhook/768d6c53-8d3c-4d4a-9f0c-aad877fb2091'
};

// Polling endpoint (separate workflow for checking status)
const pollingWebhookUrl = process.env.WEBHOOK_POLL_URL || 'https://tardan.app.n8n.cloud/webhook/poll-status'; 

// DEFAULT TO TEST URL
const useProductionWebhook =
  typeof process.env.WEBHOOK_USE_PROD === 'string'
    ? process.env.WEBHOOK_USE_PROD === 'true'
    : false;

const webhookUrl = process.env.WEBHOOK_URL || (useProductionWebhook ? webhookEndpoints.prod : webhookEndpoints.test);
const webhookTarget = new URL(webhookUrl);
const webhookClient = webhookTarget.protocol === 'https:' ? https : http;
const webhookPort = webhookTarget.port || (webhookTarget.protocol === 'https:' ? 443 : 80);
const maxWebhookAttempts = Number(process.env.WEBHOOK_MAX_ATTEMPTS) || 2;
const webhookRetryDelay = Number(process.env.WEBHOOK_RETRY_DELAY_MS) || 1200;

// UPDATED: Increased timeout to 3 minutes (180000 ms) to accommodate long-running AI workflows
const webhookTimeout = Number(process.env.WEBHOOK_TIMEOUT_MS) || 180000; 

const retryableStatusCodes = new Set([524, 522, 520, 504]);
const retryableErrors = new Set(['ECONNRESET', 'ETIMEDOUT', 'EAI_AGAIN']);

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon'
};

const server = http.createServer((req, res) => {
  // Set server-side timeout for incoming requests to match webhook timeout
  req.setTimeout(webhookTimeout + 5000);
  res.setTimeout(webhookTimeout + 5000);

  const parsedUrl = url.parse(req.url, true); // Parse query string

  // POST /api/itinerary -> Start Job
  if (req.method === 'POST' && parsedUrl.pathname === '/api/itinerary') {
    handleItineraryApi(req, res);
    return;
  }

  // GET /api/poll?jobId=... -> Check Status
  if (req.method === 'GET' && parsedUrl.pathname === '/api/poll') {
    handlePollingApi(req, res, parsedUrl.query);
    return;
  }

  const safeSuffix = path.normalize(parsedUrl.pathname).replace(/^(\.\.[/\\])+/, '');
  const requestPath = safeSuffix === '/' ? '/index.html' : safeSuffix;
  let filePath = path.join(publicDir, requestPath);

  fs.stat(filePath, (statErr, stats) => {
    if (statErr) {
      sendNotFound(res);
      return;
    }

    if (stats.isDirectory()) {
      filePath = path.join(filePath, 'index.html');
    }

    fs.readFile(filePath, (readErr, content) => {
      if (readErr) {
        sendNotFound(res);
        return;
      }

      const ext = path.extname(filePath).toLowerCase();
      const type = mimeTypes[ext] || 'application/octet-stream';
      res.writeHead(200, { 'Content-Type': type });
      res.end(content);
    });
  });
});

server.on('listening', () => {
  console.log(`\nDev server ready at http://localhost:${port}`);
  console.log('Press Ctrl+C to stop.\n');
});

server.on('error', (err) => {
  console.error('Server error:', err.message);
});

server.listen(port);

function sendNotFound(res) {
  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Not found');
}

function handleItineraryApi(req, res) {
  if (req.method !== 'POST') {
    res.writeHead(405, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ error: 'Method not allowed' }));
    return;
  }

  let body = '';
  req.on('data', (chunk) => {
    body += chunk;
    if (body.length > 1e6) {
      res.writeHead(413, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ error: 'Payload too large' }));
      req.socket.destroy();
    }
  });

  req.on('end', () => {
    let parsed;
    try {
      parsed = body ? JSON.parse(body) : {};
    } catch (err) {
      res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ error: 'Invalid JSON payload' }));
      return;
    }

    const outboundPayload = [ parsed ];

    // Use the main webhook (synchronous or async start)
    forwardToWebhook(outboundPayload, webhookTarget)
      .then((webhookResponse) => {
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(
          JSON.stringify({
            success: true,
            forwarded: true,
            remoteStatus: webhookResponse.statusCode,
            remoteBody: webhookResponse.body,
            attempts: webhookResponse.attempts || 1
          })
        );
      })
      .catch((error) => {
        console.error('Webhook forwarding failed:', error.message);
        if (!res.headersSent) {
            res.writeHead(502, { 'Content-Type': 'application/json; charset=utf-8' });
            res.end(
            JSON.stringify({
                success: false,
                forwarded: false,
                error: 'Failed to reach webhook endpoint or timeout',
                errorCode: error.code || null
            })
            );
        }
      });
  });
}

// New handler for Polling API
function handlePollingApi(req, res, query) {
  const jobId = query.jobId;
  if (!jobId) {
    res.writeHead(400, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Missing jobId parameter' }));
    return;
  }

  // Forward the polling request to the separate Polling Webhook
  // We assume the polling webhook expects a GET request or a JSON body with jobId
  // Here we'll map it to a POST body { jobId: "..." } or pass it in query params
  // Let's stick to POST as n8n webhooks are often POST by default, but GET is fine too.
  // Standard n8n webhook usage: GET /webhook/poll?jobId=...
  
  const pollUrl = new URL(pollingWebhookUrl);
  pollUrl.searchParams.set('jobId', jobId);

  const options = {
    hostname: pollUrl.hostname,
    path: `${pollUrl.pathname}${pollUrl.search}`,
    method: 'GET', // Polling is usually idempotent GET
    port: pollUrl.port || 443,
    headers: {
      'Content-Type': 'application/json',
      'User-Agent': 'route-optimizer-prototype/0.1'
    }
  };

  const pollReq = https.request(options, (pollRes) => {
    let data = '';
    pollRes.on('data', (chunk) => data += chunk);
    pollRes.on('end', () => {
      res.writeHead(pollRes.statusCode, { 'Content-Type': 'application/json' });
      res.end(data); // Pass through the n8n response directly
    });
  });

  pollReq.on('error', (err) => {
    console.error('Polling error:', err);
    res.writeHead(502, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Polling endpoint failed' }));
  });

  pollReq.end();
}

async function forwardToWebhook(payload, targetUrlObj, attempt = 1) {
  try {
    const response = await sendWebhookRequest(payload, targetUrlObj);
    if (shouldRetryStatus(response.statusCode) && attempt < maxWebhookAttempts) {
      console.warn(
        `Webhook status ${response.statusCode} on attempt ${attempt}. Retrying in ${webhookRetryDelay}ms.`
      );
      await wait(webhookRetryDelay);
      return forwardToWebhook(payload, targetUrlObj, attempt + 1);
    }
    return { ...response, attempts: attempt };
  } catch (error) {
    if (shouldRetryError(error) && attempt < maxWebhookAttempts) {
      console.warn(`Webhook error "${error.message}" on attempt ${attempt}. Retrying...`);
      await wait(webhookRetryDelay);
      return forwardToWebhook(payload, targetUrlObj, attempt + 1);
    }
    throw error;
  }
}

function sendWebhookRequest(payload, targetUrlObj) {
  return new Promise((resolve, reject) => {
    const payloadString = JSON.stringify(payload);
    
    const client = targetUrlObj.protocol === 'https:' ? https : http;
    const port = targetUrlObj.port || (targetUrlObj.protocol === 'https:' ? 443 : 80);

    const options = {
      hostname: targetUrlObj.hostname,
      path: `${targetUrlObj.pathname}${targetUrlObj.search}`,
      method: 'POST',
      port: port,
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(payloadString),
        Host: targetUrlObj.host,
        'User-Agent': 'route-optimizer-prototype/0.1'
      }
    };

    const webhookRequest = client.request(options, (webhookResponse) => {
      let responseData = '';
      webhookResponse.on('data', (chunk) => {
        responseData += chunk;
      });
      webhookResponse.on('end', () => {
        resolve({
          statusCode: webhookResponse.statusCode,
          body: responseData
        });
      });
    });

    webhookRequest.on('error', reject);

    if (webhookTimeout > 0) {
      webhookRequest.setTimeout(webhookTimeout, () => {
        const timeoutError = new Error(`Webhook request timed out after ${webhookTimeout}ms`);
        timeoutError.code = 'ETIMEDOUT';
        webhookRequest.destroy(timeoutError);
      });
    }

    webhookRequest.write(payloadString);
    webhookRequest.end();
  });
}

function shouldRetryStatus(status) {
  return retryableStatusCodes.has(Number(status));
}

function shouldRetryError(error = {}) {
  return Boolean(error.code) && retryableErrors.has(error.code);
}

function wait(duration) {
  return new Promise((resolve) => setTimeout(resolve, duration));
}

function buildAddress(property) {
  const addressLine = [property.address, property.city].filter(Boolean).join(', ');
  return addressLine || 'No address provided';
}
