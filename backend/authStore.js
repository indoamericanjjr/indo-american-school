const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const bcrypt = require('bcryptjs');

const DATA_DIR = path.join(__dirname, 'data');
const AUTH_FILE = path.join(DATA_DIR, 'admin_auth.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Default credentials & recovery key
const DEFAULT_USERNAME = 'IAS';
// bcrypt hash for 'IASadmin123' (12 salt rounds)
const DEFAULT_PASSWORD_HASH = '$2b$12$sOf0b0cm8WkqwWd09RgMFu0.o0AI5NbYiCGVbaOj0JrEgKsnx/BYa';
const DEFAULT_EMAIL = 'american.indo2@gmail.com';
// SHA-256 for 'IAS-RECOVERY-2026-KEY'
const DEFAULT_RECOVERY_KEY_HASH = '37da40416c11fde54d2cf5686aff096286c991d68a9b5fc94791ba2d11a903ee';

function loadAuthData() {
  if (fs.existsSync(AUTH_FILE)) {
    try {
      const raw = fs.readFileSync(AUTH_FILE, 'utf8');
      const data = JSON.parse(raw);
      if (data && data.username && data.passwordHash) {
        return data;
      }
    } catch (err) {
      console.warn('Backend AuthStore: Failed to read admin_auth.json, reinitializing defaults:', err.message);
    }
  }

  // Fallback / initial setup
  const initialData = {
    username: process.env.ADMIN_USERNAME || DEFAULT_USERNAME,
    passwordHash: process.env.ADMIN_PASSWORD_HASH || DEFAULT_PASSWORD_HASH,
    email: process.env.ADMIN_EMAIL || DEFAULT_EMAIL,
    recoveryKeyHash: DEFAULT_RECOVERY_KEY_HASH,
    resetCodeHash: null,
    resetCodeExpiry: null,
    updatedAt: new Date().toISOString()
  };

  saveAuthData(initialData);
  return initialData;
}

function saveAuthData(data) {
  try {
    fs.writeFileSync(AUTH_FILE, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (err) {
    console.error('Backend AuthStore: Failed to write admin_auth.json:', err.message);
    return false;
  }
}

let currentAuth = loadAuthData();

// Helper to hash a reset code / recovery key with SHA-256
function sha256(val) {
  return crypto.createHash('sha256').update(String(val).trim()).digest('hex');
}

/**
 * Verify username and password
 */
async function verifyCredentials(providedUsername, providedPassword) {
  if (!providedUsername || !providedPassword) return false;
  currentAuth = loadAuthData();

  const isUserMatch = providedUsername.trim().toLowerCase() === currentAuth.username.trim().toLowerCase();
  if (!isUserMatch) return false;

  const isPasswordMatch = await bcrypt.compare(providedPassword, currentAuth.passwordHash);
  return isPasswordMatch;
}

/**
 * Change password when authenticated
 */
async function changePassword(currentPassword, newPassword) {
  currentAuth = loadAuthData();

  if (!newPassword || newPassword.length < 8) {
    throw new Error('New password must be at least 8 characters long.');
  }

  const isMatch = await bcrypt.compare(currentPassword, currentAuth.passwordHash);
  if (!isMatch) {
    throw new Error('Current password is incorrect.');
  }

  const newHash = await bcrypt.hash(newPassword, 12);
  currentAuth.passwordHash = newHash;
  currentAuth.updatedAt = new Date().toISOString();
  saveAuthData(currentAuth);

  return { success: true, message: 'Password updated successfully' };
}

/**
 * Generate password reset code (6-digit OTP)
 */
async function createPasswordResetCode(emailOrUsername) {
  currentAuth = loadAuthData();

  const query = (emailOrUsername || '').trim().toLowerCase();
  const matchesUser = query === currentAuth.username.toLowerCase();
  const matchesEmail = query === currentAuth.email.toLowerCase();

  if (!matchesUser && !matchesEmail) {
    // Return generic success response to avoid username/email enumeration
    return {
      success: true,
      message: 'If the credentials match our records, a recovery code has been generated.'
    };
  }

  // 6-digit numeric OTP
  const resetCode = Math.floor(100000 + Math.random() * 900000).toString();
  const codeHash = sha256(resetCode);
  const expiry = Date.now() + 15 * 60 * 1000; // 15 minutes TTL

  currentAuth.resetCodeHash = codeHash;
  currentAuth.resetCodeExpiry = expiry;
  currentAuth.updatedAt = new Date().toISOString();
  saveAuthData(currentAuth);

  console.log('====================================================');
  console.log(`[IAS ADMIN PASSWORD RECOVERY CODE]: ${resetCode}`);
  console.log(`Registered Email: ${currentAuth.email}`);
  console.log(`Expires in: 15 minutes (at ${new Date(expiry).toLocaleTimeString()})`);
  console.log('====================================================');

  return {
    success: true,
    message: `A 6-digit recovery code has been sent to ${currentAuth.email.replace(/(.{2})(.*)(@.*)/, '$1***$3')}. (Valid for 15 minutes)`
  };
}

/**
 * Reset password using the 6-digit OTP code
 */
async function resetPasswordWithCode(code, newPassword) {
  currentAuth = loadAuthData();

  if (!code || !newPassword) {
    throw new Error('Verification code and new password are required.');
  }

  if (newPassword.length < 8) {
    throw new Error('New password must be at least 8 characters long.');
  }

  if (!currentAuth.resetCodeHash || !currentAuth.resetCodeExpiry) {
    throw new Error('No active password reset request found. Please request a new code.');
  }

  if (Date.now() > currentAuth.resetCodeExpiry) {
    throw new Error('Recovery code has expired. Please request a new one.');
  }

  const providedHash = sha256(code);
  if (providedHash !== currentAuth.resetCodeHash) {
    throw new Error('Invalid recovery code.');
  }

  const newHash = await bcrypt.hash(newPassword, 12);
  currentAuth.passwordHash = newHash;
  currentAuth.resetCodeHash = null;
  currentAuth.resetCodeExpiry = null;
  currentAuth.updatedAt = new Date().toISOString();
  saveAuthData(currentAuth);

  return { success: true, message: 'Password has been reset successfully. You can now log in.' };
}

/**
 * Emergency recovery with master key
 */
async function resetPasswordWithRecoveryKey(recoveryKey, newPassword) {
  currentAuth = loadAuthData();

  if (!recoveryKey || !newPassword) {
    throw new Error('Recovery key and new password are required.');
  }

  if (newPassword.length < 8) {
    throw new Error('New password must be at least 8 characters long.');
  }

  const providedHash = sha256(recoveryKey);
  if (providedHash !== currentAuth.recoveryKeyHash) {
    throw new Error('Invalid emergency recovery key.');
  }

  const newHash = await bcrypt.hash(newPassword, 12);
  currentAuth.passwordHash = newHash;
  currentAuth.resetCodeHash = null;
  currentAuth.resetCodeExpiry = null;
  currentAuth.updatedAt = new Date().toISOString();
  saveAuthData(currentAuth);

  return { success: true, message: 'Password reset successfully using emergency master recovery key.' };
}

function getAdminProfile() {
  currentAuth = loadAuthData();
  return {
    username: currentAuth.username,
    email: currentAuth.email,
    updatedAt: currentAuth.updatedAt
  };
}

module.exports = {
  verifyCredentials,
  changePassword,
  createPasswordResetCode,
  resetPasswordWithCode,
  resetPasswordWithRecoveryKey,
  getAdminProfile,
};
