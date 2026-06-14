import { JSDOM } from 'jsdom';
import fetch from 'node-fetch';

async function runSecurityAudit() {
  console.log('Starting security audit...');

  // Simulating a scan of the application
  const vulnerabilities = [];

  // Check for XSS vulnerabilities
  const response = await fetch('http://localhost:3000');
  const html = await response.text();
  const dom = new JSDOM(html);
  const scripts = dom.window.document.getElementsByTagName('script');
  for (let i = 0; i < scripts.length; i++) {
    if (scripts[i].innerHTML.includes('document.write')) {
      vulnerabilities.push('Potential XSS vulnerability found: Use of document.write');
    }
  }

  // Check for missing security headers
  const headers = response.headers;
  if (!headers.get('X-Frame-Options')) {
    vulnerabilities.push('Missing X-Frame-Options header');
  }
  if (!headers.get('Content-Security-Policy')) {
    vulnerabilities.push('Missing Content-Security-Policy header');
  }

  // Report findings
  if (vulnerabilities.length > 0) {
    console.log('Vulnerabilities found:');
    vulnerabilities.forEach(v => console.log(`- ${v}`));
  } else {
    console.log('No vulnerabilities found.');
  }

  console.log('Security audit completed.');
}

runSecurityAudit();

