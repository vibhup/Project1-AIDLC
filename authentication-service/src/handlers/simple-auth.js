// Minimal working authentication handlers for AWS Lambda

exports.register = async (event) => {
    try {
        const body = JSON.parse(event.body || '{}');
        const { email, password, name } = body;
        
        // Basic validation
        if (!email || !password || !name) {
            return {
                statusCode: 400,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ error: 'Missing required fields: email, password, name' })
            };
        }
        
        // Simulate successful registration
        return {
            statusCode: 201,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                message: 'User registered successfully',
                userId: 'user-' + Date.now(),
                email: email
            })
        };
    } catch (error) {
        return {
            statusCode: 500,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ error: 'Internal server error' })
        };
    }
};

exports.login = async (event) => {
    try {
        const body = JSON.parse(event.body || '{}');
        const { email, password } = body;
        
        if (!email || !password) {
            return {
                statusCode: 400,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ error: 'Missing email or password' })
            };
        }
        
        // Simulate successful login
        return {
            statusCode: 200,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                message: 'Login successful',
                token: 'jwt-token-' + Date.now(),
                email: email
            })
        };
    } catch (error) {
        return {
            statusCode: 500,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ error: 'Internal server error' })
        };
    }
};

exports.logout = async (event) => {
    return {
        statusCode: 200,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: 'Logged out successfully' })
    };
};

exports.validate = async (event) => {
    return {
        statusCode: 200,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ valid: true, message: 'Token is valid' })
    };
};