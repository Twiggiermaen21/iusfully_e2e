function requireEnv(name: string): string {
    const value = process.env[name];
    if (!value) {
        throw new Error(`Missing required environment variable: ${name}`);
    }
    return value;
}

export const loginData = {
    validGmailUser: {
        email: requireEnv('TEST_EMAIL_GMAIL'),
        password: requireEnv('TEST_PASSWORD'),
    },
    validSpokoUser: {
        email: requireEnv('TEST_EMAIL_SPOKO'),
        password: requireEnv('TEST_PASSWORD'),
    },
    passwordReset: {
        email: requireEnv('TEST_EMAIL_GMAIL'),
        currentPassword: requireEnv('TEST_PASSWORD'),
        newPassword: requireEnv('TEST_NEW_PASSWORD'),
    },
    unregisteredUser: {
        email: requireEnv('TEST_EMAIL_INVALID'),
        password: '01923013',
    },
    wrongPasswordUser: {
        email: requireEnv('TEST_EMAIL_SPOKO'),
        password: '11',
    },
    invalidEmailFormat: {
        email: 'kksdadasd',
    },
    invalidEmailFormatVariant: {
        email: 'ksoadkasodkaod',
    },
} as const;
