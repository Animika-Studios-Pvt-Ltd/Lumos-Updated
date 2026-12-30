const http = require('http');
const https = require('https');
const dns = require('dns').promises;
const fs = require('fs');
const path = require('path');
const url = require('url');

const PORT = 3050;

// Helper to perform HTTP GET requests and return body/headers
function makeRequest(targetUrl, timeoutMs = 6000) {
  return new Promise((resolve, reject) => {
    const parsedUrl = url.parse(targetUrl);
    const options = {
      hostname: parsedUrl.hostname,
      port: parsedUrl.port || (parsedUrl.protocol === 'https:' ? 443 : 80),
      path: parsedUrl.path,
      method: 'GET',
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      },
      timeout: timeoutMs
    };

    const client = parsedUrl.protocol === 'https:' ? https : http;
    const req = client.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        resolve({
          statusCode: res.statusCode,
          headers: res.headers,
          body: data
        });
      });
    });

    req.on('error', (err) => reject(err));
    req.on('timeout', () => {
      req.destroy();
      reject(new Error('Timeout'));
    });
    req.end();
  });
}

// Probes a subdomain to see if it hosts an active website (checks HTTPS then HTTP)
async function probeHostedSite(domain) {
  const protocols = ['https://', 'http://'];
  for (const protocol of protocols) {
    try {
      const res = await makeRequest(`${protocol}${domain}`, 3000);
      
      // Extract page title using regex
      let title = '';
      const titleMatch = res.body.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
      if (titleMatch && titleMatch[1]) {
        title = titleMatch[1].trim()
          .replace(/\s+/g, ' ')
          .replace(/&amp;/g, '&')
          .replace(/&lt;/g, '<')
          .replace(/&gt;/g, '>')
          .replace(/&quot;/g, '"')
          .replace(/&#039;/g, "'");
      }

      return {
        online: true,
        protocol: protocol.replace('://', ''),
        statusCode: res.statusCode,
        server: res.headers['server'] || 'Unknown',
        title: title || 'No Title'
      };
    } catch (err) {
      // Continue to next protocol (HTTPS -> HTTP) or fail
    }
  }
  return {
    online: false,
    protocol: null,
    statusCode: null,
    server: null,
    title: null
  };
}

// Worker pool to resolve DNS and check hosted sites concurrently with a limit
async function processSubdomains(subdomains, concurrencyLimit = 15) {
  const results = [];
  const queue = [...subdomains];
  
  async function worker() {
    while (queue.length > 0) {
      const domain = queue.shift();
      if (!domain) continue;

      let ipAddresses = [];
      let hostedInfo = { online: false, protocol: null, statusCode: null, server: null, title: null };
      
      try {
        ipAddresses = await dns.resolve4(domain);
      } catch (err) {
        // DNS resolution failed
      }

      if (ipAddresses.length > 0) {
        hostedInfo = await probeHostedSite(domain);
      }

      results.push({
        domain,
        ips: ipAddresses,
        resolves: ipAddresses.length > 0,
        ...hostedInfo
      });
    }
  }

  const workers = Array(Math.min(concurrencyLimit, subdomains.length))
    .fill(null)
    .map(() => worker());

  await Promise.all(workers);
  return results;
}

// Primary provider: crt.sh
async function queryCrtSh(domain) {
  console.log(`[Recon] Querying crt.sh for: ${domain}`);
  const crtUrl = `https://crt.sh/?q=${encodeURIComponent(domain)}&output=json`;
  const crtRes = await makeRequest(crtUrl, 8000);
  
  const contentType = crtRes.headers['content-type'] || '';
  if (!contentType.includes('application/json') && !crtRes.body.trim().startsWith('[')) {
    throw new Error('crt.sh returned HTML page/error instead of JSON');
  }
  
  const data = JSON.parse(crtRes.body);
  const subdomains = new Set();
  
  data.forEach(item => {
    if (item.common_name) {
      subdomains.add(item.common_name.toLowerCase());
    }
    if (item.name_value) {
      item.name_value.split('\n').forEach(val => {
        subdomains.add(val.trim().toLowerCase());
      });
    }
  });

  return Array.from(subdomains);
}

// Fallback provider: HackerTarget API (free host search, fast)
async function queryHackerTarget(domain) {
  console.log(`[Recon] Falling back to HackerTarget API for: ${domain}`);
  const targetUrl = `https://api.hackertarget.com/hostsearch/?q=${encodeURIComponent(domain)}`;
  const res = await makeRequest(targetUrl, 6000);
  
  if (res.body.includes('API count exceeded') || res.body.includes('error') || !res.body.trim()) {
    throw new Error('HackerTarget API limit reached or returned an error');
  }

  const subdomains = new Set();
  res.body.split('\n').forEach(line => {
    const parts = line.split(',');
    if (parts[0]) {
      subdomains.add(parts[0].trim().toLowerCase());
    }
  });

  return Array.from(subdomains);
}

// Server handler
const server = http.createServer(async (req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;

  // CORS Headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  // API Endpoint: /api/scan?domain=...
  if (pathname === '/api/scan') {
    const domainQuery = parsedUrl.query.domain;
    if (!domainQuery) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Domain query parameter is required' }));
      return;
    }

    const domain = domainQuery.trim().toLowerCase();
    let subdomains = [];
    let providerUsed = 'crt.sh';

    try {
      // 1. Try crt.sh
      subdomains = await queryCrtSh(domain);
    } catch (crtErr) {
      console.warn(`[Recon Warning] crt.sh failed: ${crtErr.message}. Attempting HackerTarget fallback...`);
      try {
        // 2. Try HackerTarget
        subdomains = await queryHackerTarget(domain);
        providerUsed = 'HackerTarget';
      } catch (fallbackErr) {
        console.error(`[Recon Error] Both providers failed.`);
        res.writeHead(503, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ 
          error: 'All subdomain discovery services are currently overloaded. Please try again in a few seconds.',
          details: `crt.sh: ${crtErr.message} | HackerTarget: ${fallbackErr.message}`
        }));
        return;
      }
    }

    try {
      // Filter and clean subdomains
      const cleanedDomains = subdomains
        .map(d => d.replace(/^\*\./, '')) // Remove wildcard prefix
        .filter(d => d.includes(domain)); // Ensure it belongs to the target domain

      const uniqueCleanedDomains = Array.from(new Set(cleanedDomains));
      console.log(`[Recon] Found ${uniqueCleanedDomains.length} unique subdomains using ${providerUsed}. Probing...`);

      // Process subdomains with concurrency limit of 15
      const scanResults = await processSubdomains(uniqueCleanedDomains, 15);

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        domain,
        provider: providerUsed,
        totalFound: uniqueCleanedDomains.length,
        results: scanResults
      }));
    } catch (err) {
      console.error(`[Scan Process Error]`, err);
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Internal server error during scanning', details: err.message }));
    }
    return;
  }

  // Serve static files
  let filePath = path.join(__dirname, pathname === '/' ? 'index.html' : pathname);
  
  if (!filePath.startsWith(__dirname)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  fs.readFile(filePath, (err, content) => {
    if (err) {
      if (err.code === 'ENOENT') {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('404 Not Found');
      } else {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end('500 Internal Server Error');
      }
    } else {
      let contentType = 'text/html';
      const ext = path.extname(filePath);
      if (ext === '.css') contentType = 'text/css';
      if (ext === '.js') contentType = 'text/javascript';
      if (ext === '.json') contentType = 'application/json';
      if (ext === '.png') contentType = 'image/png';
      
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content, 'utf-8');
    }
  });
});

server.listen(PORT, () => {
  console.log(`==================================================`);
  console.log(`   crt.sh Subdomain Scanner Server running at:`);
  console.log(`   http://localhost:${PORT}`);
  console.log(`==================================================`);
});
