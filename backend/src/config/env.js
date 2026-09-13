const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../../.env') });

const config = {
    env: process.env.NODE_ENV || 'development',
    port: parseInt(process.env.PORT || '8000', 10),
    host: process.env.HOST || '0.0.0.0',
    jwtSecret: process.env.JWT_SECRET,
    supabase: {
        url: process.env.SUPABASE_URL,
        anonKey: process.env.SUPABASE_ANON_KEY,
        serviceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY
    },
    aiServiceUrl: process.env.AI_SERVICE_URL || 'http://127.0.0.1:8001',
    n8nWebhookUrl: process.env.N8N_WEBHOOK_URL,
    corsOrigins: process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(',').map(s => s.trim()) : ['*'],
    enableAuditChain: process.env.ENABLE_AUDIT_CHAIN !== 'false',
    demoMode: process.env.DEMO_MODE === 'true',
    email: {
        host: process.env.SMTP_HOST || '',
        port: parseInt(process.env.SMTP_PORT || '587', 10),
        secure: process.env.SMTP_SECURE === 'true',
        user: process.env.SMTP_USER || '',
        pass: process.env.SMTP_PASS || '',
        from: process.env.FROM_EMAIL || process.env.SMTP_FROM || 'Swasthya Health <no-reply@swasthya.org>',
        appUrl: process.env.APP_URL || process.env.FRONTEND_URL || 'http://localhost:5173'
    }
};

module.exports = config;
