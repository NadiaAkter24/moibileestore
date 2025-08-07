const signin = async (user) => { 
  try {
    let response = await fetch('/api/auth/signin', {  // fixed URL here
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json' 
      },
      body: JSON.stringify(user)
    });
    return await response.json();
  } catch(err) {
    console.log(err);
  }
}

const signout = async () => { 
  try {
    let response = await fetch('/api/auth/signout', { method: 'GET' });  // also fix signout URL
    return await response.json();
  } catch(err) { 
    console.log(err);
  } 
}

export { signin, signout }
