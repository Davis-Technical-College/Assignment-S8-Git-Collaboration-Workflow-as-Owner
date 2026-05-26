const handle = document.querySelector('.lists');

const displayList = (data) => {
  let newContent = `<h2>${data[0].category}</h2>`;

  data.forEach(item => {
    newContent += `<li>${item.activity}</li>`;
  });

  handle.innerHTML += newContent;
};

const getTodos = (resource, callback) => {
  const request = new XMLHttpRequest();

  request.addEventListener('readystatechange', () => {
    if (request.readyState === 4 && request.status === 200) {
      const data = JSON.parse(request.responseText);
      callback(undefined, data);
    } else if (request.readyState === 4) {
      callback('Could not fetch the data', undefined);
    }
  });

  request.open('GET', resource);
  request.send();
};

getTodos('english.json', (err, data) => {
  if (err) {
    console.log(err);
  } else {
    console.log('promise 1 resolved:', data);
    displayList(data);

    getTodos('programming.json', (err, data) => {
      if (err) {
        console.log(err);
      } else {
        console.log('promise 2 resolved:', data);
        displayList(data);

        getTodos('fitness.json', (err, data) => {
          if (err) {
            console.log(err);
          } else {
            console.log('promise 3 resolved:', data);
            displayList(data);
          }
        });
      }
    });
  }
});