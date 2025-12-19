// Simple API test script
const testAPI = async () => {
  const baseURL = 'http://localhost:5000/api';
  
  console.log('Testing NotesApp API...\n');
  
  try {
    // Test health endpoint
    console.log('1. Testing health endpoint...');
    const healthResponse = await fetch(`${baseURL}/health`);
    const healthData = await healthResponse.json();
    console.log('Health check:', healthData.message);
    
    // Test user registration
    console.log('\n2. Testing user registration...');
    const registerData = {
      username: 'testuser',
      email: 'test@example.com',
      password: 'password123'
    };
    
    const registerResponse = await fetch(`${baseURL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(registerData)
    });
    
    const registerResult = await registerResponse.json();
    console.log('Registration:', registerResult.message);
    
    // Test user login
    console.log('\n3. Testing user login...');
    const loginData = {
      email: 'test@example.com',
      password: 'password123'
    };
    
    const loginResponse = await fetch(`${baseURL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(loginData)
    });
    
    const loginResult = await loginResponse.json();
    console.log('Login:', loginResult.message);
    
    if (loginResult.token) {
      console.log('Token received:', loginResult.token.substring(0, 20) + '...');
      
      // Test creating a note
      console.log('\n4. Testing note creation...');
      const noteData = {
        title: 'Test Note',
        description: 'This is a test note',
        category: 'Study Notes'
      };
      
      const noteResponse = await fetch(`${baseURL}/notes`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${loginResult.token}`
        },
        body: JSON.stringify(noteData)
      });
      
      const noteResult = await noteResponse.json();
      console.log('Note creation:', noteResult.title ? 'Success' : 'Failed');
    }
    
  } catch (error) {
    console.error('Test failed:', error.message);
  }
};

// Run if called directly
if (require.main === module) {
  testAPI();
}

module.exports = testAPI;