let url = 'https://randomuser.me/api/?nat=in';
console.log('Fetching user data from:', url);
const getUser = async function() {
  try { 
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    const user = await response.json();
    console.log(user);
    document.querySelector('.user-details').innerHTML = `
      <h1>User Details</h1>
      <img src="${user.results[0].picture.large}" alt="User Picture" class="user-image" />
      <h2 class="user-name">${user.results[0].name.first} ${user.results[0].name.last}</h2>
      <p class="user-email">Email: ${user.results[0].email}</p>
      <p class="user-location">Location: ${user.results[0].location.city}, ${user.results[0].location.country}</p>
      <p>Phone: ${user.results[0].phone}</p>
    `;
    return user;

  } catch (error) {
    console.error('There has been a problem with your fetch operation:', error);
    return null;
  } 
}
