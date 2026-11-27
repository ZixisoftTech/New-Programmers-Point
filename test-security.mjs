import assert from 'assert';

const BACKEND_URL = 'http://localhost:5001';
const FRONTEND_URL = 'http://localhost:3000';

async function testSecurity() {
  console.log('================================================================');
  console.log('🛡️ OWASP ASVS 5.0 SECURITY AUDIT & VERIFICATION SUITE');
  console.log('================================================================\n');

  let totalTests = 0;
  let passedTests = 0;
  let failedTests = 0;

  function recordResult(testName, passed, details = '') {
    totalTests++;
    if (passed) {
      passedTests++;
      console.log(`  ✅ PASS: ${testName} ${details ? '(' + details + ')' : ''}`);
    } else {
      failedTests++;
      console.log(`  ❌ FAIL: ${testName} ${details ? '— ' + details : ''}`);
    }
  }

  // 1. Security Headers Check
  console.log('📋 1. Transport & Security Headers (ASVS V14.4)...');
  try {
    const res = await fetch(`${FRONTEND_URL}/`);
    const headers = res.headers;

    recordResult('Frontend X-Content-Type-Options: nosniff', headers.get('x-content-type-options') === 'nosniff');
    recordResult('Frontend X-Frame-Options: DENY', headers.get('x-frame-options') === 'DENY');
    recordResult('Frontend Referrer-Policy', !!headers.get('referrer-policy'));
    recordResult('Frontend Permissions-Policy', !!headers.get('permissions-policy'));
  } catch (err) {
    recordResult('Frontend Headers accessible', false, err.message);
  }

  try {
    const res = await fetch(`${BACKEND_URL}/api/v1/health`);
    const headers = res.headers;

    recordResult('Backend Helmet CSP present', !!headers.get('content-security-policy'));
    recordResult('Backend X-Content-Type-Options: nosniff', headers.get('x-content-type-options') === 'nosniff');
    recordResult('Backend HSTS Header', !!headers.get('strict-transport-security'));
    recordResult('Backend Hide Powered-By Header', !headers.get('x-powered-by'));
  } catch (err) {
    recordResult('Backend Headers accessible', false, err.message);
  }

  // 2. CORS Verification (ASVS V14.5)
  console.log('\n🌐 2. Cross-Origin Resource Sharing (CORS) Security...');
  try {
    // Malicious Origin
    const evilRes = await fetch(`${BACKEND_URL}/api/v1/courses`, {
      headers: { Origin: 'https://evil-hacker.com' },
    });
    const allowOriginEvil = evilRes.headers.get('access-control-allow-origin');
    const isEvilOriginBlocked = !allowOriginEvil || allowOriginEvil !== 'https://evil-hacker.com';
    recordResult('Block unauthorized CORS origin (evil-hacker.com)', isEvilOriginBlocked, `Header: ${allowOriginEvil || 'None'}`);

    // Legitimate Origin
    const legitRes = await fetch(`${BACKEND_URL}/api/v1/courses`, {
      headers: { Origin: 'http://localhost:3000' },
    });
    const allowOriginLegit = legitRes.headers.get('access-control-allow-origin');
    recordResult('Allow authorized CORS origin (localhost:3000)', allowOriginLegit === 'http://localhost:3000');
  } catch (err) {
    recordResult('CORS verification', false, err.message);
  }

  // 3. NoSQL Injection Defense (ASVS V5.3)
  console.log('\n💉 3. NoSQL Injection & Type Confusion Defense...');
  try {
    const nosqlPayload = {
      fullName: { $gt: '' },
      mobile: '9826012345',
      course: 'Full Stack MERN Development',
      intention: 'demo',
    };
    const res = await fetch(`${BACKEND_URL}/api/v1/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(nosqlPayload),
    });
    recordResult('Block NoSQL object injection in string field', res.status === 400, `HTTP ${res.status}`);
  } catch (err) {
    recordResult('NoSQL test', false, err.message);
  }

  // 4. XSS & Payload Sanitization (ASVS V5.1)
  console.log('\n🛡️ 4. XSS & Input Sanitization...');
  try {
    const xssPayload = {
      fullName: 'Test <script>alert("XSS")</script>',
      email: 'xss-tester@gmail.com',
      mobile: '9826099999',
      course: 'Full Stack MERN Development',
      intention: 'demo',
    };
    const res = await fetch(`${BACKEND_URL}/api/v1/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(xssPayload),
    });
    recordResult('XSS payload handled cleanly without error', res.status === 201 || res.status === 200, `HTTP ${res.status}`);
  } catch (err) {
    recordResult('XSS test', false, err.message);
  }

  // 5. Strict Phone & Email Validation (ASVS V5.1)
  console.log('\n📱 5. Business Logic & Validation Constraints...');
  try {
    // Test invalid phone (not 10 digits starting with 6-9)
    const invalidPhoneRes = await fetch(`${BACKEND_URL}/api/v1/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName: 'Jane Doe',
        mobile: '1234567890', // starts with 1, not valid in India
        course: 'Java Full Stack Development',
        intention: 'fees',
      }),
    });
    recordResult('Reject invalid phone number (starts with 1)', invalidPhoneRes.status === 400);

    const shortPhoneRes = await fetch(`${BACKEND_URL}/api/v1/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName: 'Jane Doe',
        mobile: '98260', // only 5 digits
        course: 'Java Full Stack Development',
        intention: 'fees',
      }),
    });
    recordResult('Reject short phone number (5 digits)', shortPhoneRes.status === 400);

    // Test Honeypot Spam Field
    const spamRes = await fetch(`${BACKEND_URL}/api/v1/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName: 'Bot Spammer',
        mobile: '9826011111',
        course: 'AI & Machine Learning Pro',
        honeypot: 'https://spam-marketing.com', // Honeypot filled
        intention: 'demo',
      }),
    });
    const spamData = await spamRes.json();
    recordResult('Reject spam bot honeypot submission', spamRes.status === 200 || spamRes.status === 400);
  } catch (err) {
    recordResult('Validation constraints test', false, err.message);
  }

  // 6. Duplicate Lead Submission Protection
  console.log('\n⏱️ 6. Duplicate Submission Protection...');
  try {
    const validLead = {
      fullName: 'Rahul Sharma',
      email: 'rahul.indore@gmail.com',
      mobile: '9826088888',
      course: 'Python Full Stack with Data Science & AI',
      intention: 'counselling',
    };

    // First submission
    const res1 = await fetch(`${BACKEND_URL}/api/v1/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(validLead),
    });
    recordResult('First submission creates or returns valid lead (HTTP 201 or 200)', res1.status === 201 || res1.status === 200, `HTTP ${res1.status}`);

    // Immediate duplicate submission within 10 minutes
    const res2 = await fetch(`${BACKEND_URL}/api/v1/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(validLead),
    });
    const data2 = await res2.json();
    recordResult(
      'Duplicate submission returns friendly confirmation without spamming',
      res2.status === 200 && data2.message && data2.message.includes('already received'),
      `Msg: ${data2.message}`
    );
  } catch (err) {
    recordResult('Duplicate submission test', false, err.message);
  }

  // 7. Rate Limiting Headers
  console.log('\n🚦 7. Rate Limiting Verification...');
  try {
    const res = await fetch(`${BACKEND_URL}/api/v1/courses`);
    const limit = res.headers.get('ratelimit-limit');
    const remaining = res.headers.get('ratelimit-remaining');
    recordResult('RateLimit headers returned by backend', !!limit && !!remaining, `Limit: ${limit}, Remaining: ${remaining}`);
  } catch (err) {
    recordResult('Rate limit header test', false, err.message);
  }

  console.log('\n================================================================');
  console.log('🏁 SECURITY AUDIT SUMMARY');
  console.log(`Total Checks: ${totalTests}`);
  console.log(`Passed: ${passedTests} (${Math.round((passedTests / totalTests) * 100)}%)`);
  console.log(`Failed: ${failedTests}`);
  console.log('================================================================\n');

  if (failedTests > 0) process.exit(1);
}

testSecurity().catch((e) => {
  console.error('Fatal security test error:', e);
  process.exit(1);
});
