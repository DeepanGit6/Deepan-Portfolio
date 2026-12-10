'use strict';

const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');

const root = path.resolve(__dirname);
const allowedRoots = new Set(['index.html', 'styles', 'scripts', 'assets']);
const maxBodyBytes = 10 * 1024;
const mimeTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.pdf': 'application/pdf',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp'
};

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function sendJson(response, status, payload) {
  response.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff'
  });
  response.end(JSON.stringify(payload));
}

function readJsonBody(request) {
  return new Promise((resolve, reject) => {
    let body = '';
    let settled = false;

    request.on('data', (chunk) => {
      if (settled) return;
      body += chunk;
      if (Buffer.byteLength(body, 'utf8') > maxBodyBytes) {
        settled = true;
        reject(new HttpError(413, 'Your message is too large.'));
        request.resume();
      }
    });

    request.on('end', () => {
      if (settled) return;
      try {
        resolve(JSON.parse(body));
      } catch {
        reject(new HttpError(400, 'Please submit a valid message.'));
      }
    });

    request.on('error', (error) => {
      if (!settled) reject(error);
    });
  });
}

function validateSubmission(data) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    throw new HttpError(400, 'Please submit a valid message.');
  }

  const { name, email, message } = data;
  if (typeof name !== 'string' || typeof email !== 'string' || typeof message !== 'string') {
    throw new HttpError(400, 'Please fill out all fields.');
  }

  const cleanName = name.trim();
  const cleanEmail = email.trim();
  const cleanMessage = message.trim();

  if (!cleanName || cleanName.length > 120 || /[\u0000-\u001f\u007f]/.test(cleanName)) {
    throw new HttpError(400, 'Please enter a valid name.');
  }
  if (
    cleanEmail.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)
  ) {
    throw new HttpError(400, 'Please enter a valid email address.');
  }
  if (!cleanMessage || cleanMessage.length > 5000) {
    throw new HttpError(400, 'Please enter a message under 5,000 characters.');
  }

  return { name: cleanName, email: cleanEmail, message: cleanMessage };
}

async function sendContactEmail(submission) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const to = process.env.CONTACT_EMAIL || 'deepandeepan52594@gmail.com';

  if (!apiKey || !from) {
    throw new HttpError(503, 'Email delivery is not configured yet. Please email directly.');
  }

  let response;
  try {
    response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: submission.email,
        subject: `Portfolio message from ${submission.name}`,
        text: `Name: ${submission.name}\nEmail: ${submission.email}\n\n${submission.message}`
      }),
      signal: AbortSignal.timeout(10000)
    });
  } catch (error) {
    console.error('Resend request failed:', error);
    throw new HttpError(502, 'The email service is temporarily unavailable. Please try again or email directly.');
  }

  if (!response.ok) {
    const details = await response.text();
    console.error(`Resend rejected a contact message (${response.status}): ${details.slice(0, 1000)}`);
    throw new HttpError(502, 'The message could not be delivered. Please try again or email directly.');
  }
}

async function serveStaticFile(request, response, pathname) {
  let decodedPath;
  try {
    decodedPath = decodeURIComponent(pathname);
  } catch {
    throw new HttpError(400, 'Invalid URL path.');
  }

  if (decodedPath === '/') decodedPath = '/index.html';
  const relativePath = decodedPath.replace(/^\/+/, '');
  const filePath = path.resolve(root, relativePath);
  const normalizedPath = path.relative(root, filePath);
  if (
    !normalizedPath ||
    normalizedPath === '..' ||
    normalizedPath.startsWith(`..${path.sep}`) ||
    path.isAbsolute(normalizedPath) ||
    !allowedRoots.has(normalizedPath.split(path.sep)[0])
  ) {
    throw new HttpError(404, 'Not found.');
  }

  let file;
  try {
    file = await fs.readFile(filePath);
  } catch (error) {
    if (error.code === 'ENOENT' || error.code === 'EISDIR') {
      throw new HttpError(404, 'Not found.');
    }
    throw error;
  }

  response.writeHead(200, {
    'Content-Type': mimeTypes[path.extname(filePath).toLowerCase()] || 'application/octet-stream',
    'Cache-Control': filePath.endsWith('.html') ? 'no-cache' : 'public, max-age=3600',
    'X-Content-Type-Options': 'nosniff'
  });
  response.end(request.method === 'HEAD' ? undefined : file);
}

async function handleRequest(request, response) {
  try {
    const url = new URL(request.url, 'http://localhost');

    if (url.pathname === '/api/contact') {
      if (request.method !== 'POST') {
        response.setHeader('Allow', 'POST');
        throw new HttpError(405, 'Method not allowed.');
      }
      if (!request.headers['content-type']?.startsWith('application/json')) {
        throw new HttpError(415, 'Please submit the form as JSON.');
      }

      const submission = validateSubmission(await readJsonBody(request));
      await sendContactEmail(submission);
      sendJson(response, 200, { message: 'Your message was sent successfully.' });
      return;
    }

    if (request.method !== 'GET' && request.method !== 'HEAD') {
      response.setHeader('Allow', 'GET, HEAD');
      throw new HttpError(405, 'Method not allowed.');
    }

    await serveStaticFile(request, response, url.pathname);
  } catch (error) {
    const status = error instanceof HttpError ? error.status : 500;
    if (status === 500) console.error('Request failed:', error);
    sendJson(
      response,
      status,
      { error: status === 500 ? 'An unexpected error occurred. Please try again later.' : error.message }
    );
  }
}

const port = Number(process.env.PORT || 3000);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('PORT must be a valid TCP port.');
}

const server = http.createServer(handleRequest);
server.listen(port, process.env.HOST || '0.0.0.0', () => {
  console.log(`Portfolio server listening on port ${port}`);
});
