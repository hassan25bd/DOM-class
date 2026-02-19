// // Create a new paragraph element
// const paragraph = document.createElement('p');
// paragraph.textContent = 'Hello, World!';

// // Create a new heading element
// const heading = document.createElement('h1');
// heading.textContent = 'Welcome to the DOM';

// // Create a new div container
// const container = document.createElement('div');
// container.className = 'my-container';

// // Append elements to the container
// container.appendChild(heading);
// container.appendChild(paragraph);

// // Append the container to the body
// document.body.appendChild(container);

// // Create and append a list
// const list = document.createElement('ul');
// const items = ['Item 1', 'Item 2', 'Item 3'];

// items.forEach(itemText => {
//     const listItem = document.createElement('li');
//     listItem.textContent = itemText;
//     list.appendChild(listItem);
// });

// container.appendChild(list);

// // 1. parent node
// const MainContainer = document.querySelector('.main-container');

// // 2. child nodes
// const childNodes = MainContainer.childNodes;

// // 3. first child
// const firstChild = MainContainer.firstChild;

// // 4. last child
// const lastChild = MainContainer.lastChild;

// // 5. next sibling
// const nextSibling = MainContainer.nextSibling;

// // 6. previous sibling
// const previousSibling = MainContainer.previousSibling;

// // 7. append child
// const newParagraph = document.createElement('p');

// // crate h1
// const newHeading = document.createElement('h1');
// h1.innerText = 'New Heading';

// // append h1 to main container
// MainContainer.appendChild(newHeading);


// // easier to create HTML

// const htmlString = `
//     <h2>Dynamic DOM Manipulation</h2>
//     <p>This content was created using innerHTML.</p>
// `;
// MainContainer.innerHTML = htmlString;
