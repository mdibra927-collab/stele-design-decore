import express from 'express';
import type { NextFunction, Request, Response } from 'express';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const DIST_DIR = path.resolve(__dirname, 'dist');

interface EnquiryRecord {
  enquiryId: string;
  fullName: string;
  email: string;
  phone: string;
  enquiryType: string;
  message: string;
  receivedAt: string;
}

function resolveEnquiriesFile(): string {
  const localDir = path.resolve(__dirname, '.viola_data');
  try {
    if (!fs.existsSync(localDir)) {
      fs.mkdirSync(localDir, { recursive: true });
    }
    fs.accessSync(localDir, fs.constants.W_OK);
    return path.join(localDir, 'enquiries.json');
  } catch {
    const tmpDir = path.join(os.tmpdir(), 'viola_data');
    if (!fs.existsSync(tmpDir)) {
      fs.mkdirSync(tmpDir, { recursive: true });
    }
    return path.join(tmpDir, 'enquiries.json');
  }
}

function readEnquiries(filePath: string): EnquiryRecord[] {
  try {
    if (!fs.existsSync(filePath)) {
      return [];
    }
    const raw = fs.readFileSync(filePath, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveEnquiry(record: EnquiryRecord): void {
  const filePath = resolveEnquiriesFile();
  const current = readEnquiries(filePath);
  current.unshift(record);
  fs.writeFileSync(filePath, JSON.stringify(current.slice(0, 200), null, 2), 'utf8');
}

function serveProductionDist(app: express.Express): void {
  app.use(
    '/assets',
    express.static(path.join(DIST_DIR, 'assets'), {
      maxAge: '1y',
      immutable: true,
    }),
  );

  app.use(
    express.static(DIST_DIR, {
      maxAge: '1h',
    }),
  );

  app.get('*', (req: Request, res: Response) => {
    if (req.path.startsWith('/api/')) {
      res.status(404).json({ error: 'API endpoint not found.' });
      return;
    }

    if (path.extname(req.path) !== '') {
      res.status(404).send('Not found');
      return;
    }

    const indexPath = path.join(DIST_DIR, 'index.html');
    if (!fs.existsSync(indexPath)) {
      res.status(503).send('Application build not found.');
      return;
    }

    res.sendFile(indexPath);
  });
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  app.use((_req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    next();
  });

  app.use(express.json({ limit: '64kb' }));

  app.use((err: unknown, _req: Request, res: Response, next: NextFunction) => {
    if (err instanceof SyntaxError && 'status' in err && (err as { status?: number }).status === 400) {
      res.status(400).json({ error: 'Invalid JSON request payload.' });
      return;
    }
    next(err);
  });

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true, service: 'viola-estates-web' });
  });

  app.post('/api/enquiries', (req: Request, res: Response) => {
    const body = req.body ?? {};
    const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const enquiryType = typeof body.enquiryType === 'string' ? body.enquiryType.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (fullName.length < 2 || fullName.length > 120) {
      res.status(400).json({ error: 'Please enter your full name (2 to 120 characters).' });
      return;
    }

    if (email.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }

    if (phone.length < 7 || phone.length > 40) {
      res.status(400).json({ error: 'Please enter a valid contact phone number.' });
      return;
    }

    if (!enquiryType || enquiryType.length > 100) {
      res.status(400).json({ error: 'Please select an enquiry type.' });
      return;
    }

    if (message.length < 10 || message.length > 4000) {
      res.status(400).json({ error: 'Please enter a message between 10 and 4000 characters.' });
      return;
    }

    const record: EnquiryRecord = {
      enquiryId: `VE-${Date.now().toString().slice(-6)}`,
      fullName,
      email,
      phone,
      enquiryType,
      message,
      receivedAt: new Date().toISOString(),
    };

    try {
      saveEnquiry(record);
      res.status(201).json({
        enquiryId: record.enquiryId,
        receivedAt: record.receivedAt,
        enquiryType: record.enquiryType,
      });
    } catch {
      res.status(500).json({ error: 'Unable to record enquiry on server.' });
    }
  });

  app.use('/api/*', (_req: Request, res: Response) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  const hasDistBuild = fs.existsSync(path.join(DIST_DIR, 'index.html'));
  const isProduction =
    process.env.NODE_ENV === 'production' ||
    (process.env.npm_lifecycle_event === 'start' && hasDistBuild);

  if (isProduction) {
    serveProductionDist(app);
  } else {
    try {
      const { createServer: createViteServer } = await import('vite');
      const vite = await createViteServer({
        server: { middlewareMode: true },
        appType: 'spa',
      });
      app.use(vite.middlewares);
    } catch {
      if (hasDistBuild) {
        serveProductionDist(app);
      } else {
        throw new Error('Unable to start Vite dev server and no production build found in dist/.');
      }
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Viola Estates server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
