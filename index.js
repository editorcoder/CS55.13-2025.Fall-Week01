/*
editorcoder
2025-08-26
SRJC CS55.13 Fall 2025
Week 1: Assignment 2: Git + GitHub Basics 
*/

// import the Node.js http module and assign it to the variable 'echttp'
let echttp = require("http");

// create an http server using the createServer() method on 'echttp'
let ecserver = echttp.createServer(
  // define a requestListener function to receive and respond to user requests made to the server
  function( ecrequest, ecresponse) {

    console.log ( ecrequest.url ); // log the user request to the console

    let ectext; // define a variable to hold some response text 
    switch (ecrequest.url) {
        case '/': // default OR no request made
            ectext = ''; // no specific text response needed
            break;
        case '/hey': // an acceptable request '/hey'
            ectext = 'Hay is for horses!'; //  response to '/hey'
            break;
        case '/testing': // an acceptable request '/testing'
            ectext = 'One, two, three!'; //  response to '/testing'
            break;
        case '/hello': // an acceptable request '/hello'
            ectext = 'Hello, yourself!'; //  response to '/hey'
            break;
        default: // any other request is not acceptable!
            ectext = 'rick'; //  response to any unacceptable request!
    }

     if ( ectext === "rick" ) { // unacceptable requests will be rickrolled!
       ecresponse.writeHead ( 200, { "content-type": "text/html" } );
       ecresponse.end ( '<a href="https://youtu.be/dQw4w9WgXcQ" target="_blank">Click here</a>' );
    }
     else { // acceptable requests will be given an appropriate response
       ecresponse.writeHead ( 200, { "content-type": "text/plain" } );
       ecresponse.end ( ectext + "\n ");
    }

  }
);

// start the server: listen for requests at the specified port and IP address using the .listen() method
ecserver.listen( 8080, "127.0.0.1" );
console.log( "Server is running...");

