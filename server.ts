import express, { Request, Response } from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface ContactInquiry {
  referenceId: string;
  fullName: string;
  email: string;
  subject: string;
  message: string;
  receivedAt: string;
}

const recentInquiries: ContactInquiry[] = [];

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

function sanitizeMessageBody(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLength);
}

function isValidEmail(email: string): boolean {
  if (!email || email.length > 160) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function buildAcademicCvHtml(): string {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Curriculum Vitae — Prof. (Dr.) Arvind K. Sharma</title>
  <style>
    body {
      font-family: Georgia, "Times New Roman", serif;
      color: #1A202C;
      background: #FFFFFF;
      max-width: 820px;
      margin: 40px auto;
      padding: 0 28px 60px;
      line-height: 1.6;
    }
    header {
      border-bottom: 2px solid #12263F;
      padding-bottom: 18px;
      margin-bottom: 26px;
    }
    .kicker {
      font-family: Arial, Helvetica, sans-serif;
      font-size: 11px;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: #98522E;
      margin-bottom: 6px;
    }
    h1 {
      font-size: 30px;
      margin: 0 0 6px 0;
      color: #12263F;
    }
    .subtitle {
      font-family: Arial, Helvetica, sans-serif;
      font-size: 14px;
      color: #1D3554;
      font-weight: 600;
      margin: 0 0 8px 0;
    }
    .meta {
      font-family: Arial, Helvetica, sans-serif;
      font-size: 12px;
      color: #556272;
    }
    h2 {
      font-size: 14px;
      color: #12263F;
      border-bottom: 1px solid #C8D3E0;
      padding-bottom: 5px;
      margin-top: 26px;
      margin-bottom: 12px;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      font-family: Arial, Helvetica, sans-serif;
    }
    ul {
      margin: 0;
      padding-left: 18px;
    }
    li {
      margin-bottom: 8px;
      font-size: 14px;
    }
    @media print {
      body { margin: 16px auto; }
    }
  </style>
</head>
<body>
  <header>
    <div class="kicker">Curriculum Vitae &middot; Executive Academic Dossier</div>
    <h1>Prof. (Dr.) Arvind K. Sharma</h1>
    <p class="subtitle">Director &amp; Chairperson, Institutional Quality Council &mdash; National Institute of Management &amp; Governance (NIMG), Pune</p>
    <div class="meta">
      Approved Ph.D. Research Guide &middot; Banking, Finance &amp; Strategic Management &middot; office@arvindsharma-academic.example
    </div>
  </header>

  <h2>Academic Qualifications</h2>
  <ul>
    <li><strong>Ph.D. (Banking &amp; Finance)</strong> &mdash; University Faculty of Commerce &amp; Management (2006)</li>
    <li><strong>M.Phil. (Commerce &amp; Research Methodology)</strong> &mdash; Postgraduate Department of Commerce (2002)</li>
    <li><strong>M.B.A. (Financial Management)</strong> &mdash; Institute of Business Studies (1999)</li>
    <li><strong>M.Com. (Advanced Accountancy)</strong> &mdash; University Commerce Faculty (1997)</li>
    <li><strong>B.Com. (Commerce &amp; Economics)</strong> &mdash; Affiliated College of Commerce (1995)</li>
  </ul>

  <h2>Institutional Leadership &amp; Governance</h2>
  <ul>
    <li><strong>Director &amp; Chairperson, Institutional Quality Council (2016 &ndash; Present)</strong> &mdash; National Institute of Management &amp; Governance (NIMG), Pune</li>
    <li><strong>Approved Ph.D. Research Guide &amp; Doctoral Committee Chair (2011 &ndash; Present)</strong> &mdash; Faculty of Commerce &amp; Management</li>
    <li><strong>Professor &amp; Head, Department of Finance (2006 &ndash; 2016)</strong> &mdash; School of Business &amp; Economic Studies</li>
  </ul>

  <h2>Research Guidance &amp; Specialization</h2>
  <ul>
    <li>Supervised <strong>12 Ph.D. Scholars</strong> (8 Awarded, 4 Ongoing) across Banking &amp; Finance, Corporate Governance, Taxation, and Wealth-Tech Literacy.</li>
    <li>Active research focus on Indian corporate bond markets, ESG capital allocation, and digital financial inclusion.</li>
  </ul>

  <h2>Selected Published Books</h2>
  <ul>
    <li><em>Corporate Financial Governance &amp; Capital Markets</em> (2023) &mdash; Prof. (Dr.) A. K. Sharma, Dr. M. R. Joshi &middot; Academic Press India &middot; ISBN 978-93-81420-11-4</li>
    <li><em>Direct Taxation &amp; Regulatory Practice</em> (2021) &mdash; Prof. (Dr.) A. K. Sharma, Prof. S. K. Deshpande &middot; National Management Publishers &middot; ISBN 978-93-81420-08-4</li>
    <li><em>Financial Management: Theory &amp; Case Applications</em> (2019) &mdash; Prof. (Dr.) A. K. Sharma &middot; Commerce Horizon Press &middot; ISBN 978-93-81420-04-6</li>
    <li><em>Accounting for Executive Decisions</em> (2017) &mdash; Prof. (Dr.) A. K. Sharma, Dr. R. N. Kulkarni &middot; Commerce Horizon Press &middot; ISBN 978-93-81420-01-5</li>
  </ul>
</body>
</html>`;
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === 'production';

  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  app.post('/api/contact', (req: Request, res: Response) => {
    const fullName = sanitizeText(req.body?.fullName, 120);
    const email = sanitizeText(req.body?.email, 160).toLowerCase();
    const subject = sanitizeText(req.body?.subject, 180);
    const message = sanitizeMessageBody(req.body?.message, 3000);

    const fieldErrors: Record<string, string> = {};
    if (fullName.length < 2) {
      fieldErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!isValidEmail(email)) {
      fieldErrors.email = 'Please provide a valid academic or professional email address.';
    }
    if (subject.length < 3) {
      fieldErrors.subject = 'Please specify a concise subject (at least 3 characters).';
    }
    if (message.length < 10) {
      fieldErrors.message = 'Please include a message of at least 10 characters.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        ok: false,
        error: 'Please review the highlighted fields before submitting.',
        fieldErrors,
      });
      return;
    }

    const now = new Date();
    const dateStamp = now.toISOString().slice(0, 10).replace(/-/g, '');
    const suffix = Math.random().toString(36).substring(2, 6).toUpperCase();
    const referenceId = `INQ-${dateStamp}-${suffix}`;

    const entry: ContactInquiry = {
      referenceId,
      fullName,
      email,
      subject,
      message,
      receivedAt: now.toISOString(),
    };

    recentInquiries.unshift(entry);
    if (recentInquiries.length > 100) {
      recentInquiries.length = 100;
    }

    res.status(201).json({
      ok: true,
      referenceId,
      receivedAt: entry.receivedAt,
      summary: {
        fullName,
        subject,
      },
    });
  });

  app.get('/api/cv', (_req: Request, res: Response) => {
    const html = buildAcademicCvHtml();
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader(
      'Content-Disposition',
      'attachment; filename="Prof_Dr_Arvind_K_Sharma_Academic_CV.html"'
    );
    res.status(200).send(html);
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR !== 'true',
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (req: Request, res: Response) => {
      if (req.path.startsWith('/api/')) {
        res.status(404).json({ ok: false, error: 'Endpoint not found.' });
        return;
      }
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Academic portfolio server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
