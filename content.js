/* Career details come from the supplied résumé. The calendar is a fixed record
   of 2026, captured from the public profile on 1 January 2027. */
const portfolio = {
  github: 'https://github.com/harshadtech22',
  calendar: {
    year: 2026,
    days: {
      '01-18':5, '02-06':6, '02-08':1, '02-09':4, '02-27':3,
      '03-08':2, '03-11':1, '03-13':4, '03-16':2, '03-19':2, '03-22':9,
      '03-25':1, '03-30':1, '05-29':3, '10-05':1,
      '12-21':4, '12-22':17, '12-23':2, '12-24':3, '12-25':4,
      '12-26':11, '12-27':3, '12-28':3, '12-29':5, '12-30':2, '12-31':19
    }
  },
  skills: [
    {name:'Python', title:'Programming', text:'I use Python for flight searches and desktop tools. I also work with C++ and data structures.', tone:'#edf5ff',
      icon:'<path fill="#3073a5" d="M16 2C8 2 9 4 9 9h8v1H7c-6 0-6 13-1 13h2v-3a5 5 0 0 1 5-5h6c3 0 4-2 4-5V7c0-3-1-5-7-5Z"/><path transform="rotate(180 16 16)" fill="#ffc535" d="M16 2C8 2 9 4 9 9h8v1H7c-6 0-6 13-1 13h2v-3a5 5 0 0 1 5-5h6c3 0 4-2 4-5V7c0-3-1-5-7-5Z"/><g fill="white"><circle cx="13" cy="6" r="1.4"/><circle cx="19" cy="26" r="1.4"/></g>'},
    {name:'TensorFlow',title:'Machine learning',text:'I built a convolutional neural network in TensorFlow to classify leaf images. I’m studying supervised and unsupervised learning, neural networks and the foundations of deep learning.',tone:'#fff2e6',
      icon:'<path fill="#ff8a00" d="M2 9 15 2v28l-5-3V12l-8 4ZM17 2l13 7v7l-8-4v5l6 3v6l-6-3v4l-5 3Z"/><path fill="#f06400" d="M10 12l5-3v21l-5-3ZM17 9l5 3v15l-5 3Z"/>'},
    {name:'React',title:'Web interfaces',text:'I built the frontend for The Digital Shelf in React.js and connected it to UPI payments. My web toolkit also includes HTML5, CSS3, JavaScript and Leaflet.js.',tone:'#1a293b',
      icon:'<g stroke="#64dafa" fill="none" stroke-width="1.6"><ellipse cx="16" cy="16" rx="15" ry="5.8"/><ellipse transform="rotate(60 16 16)" cx="16" cy="16" rx="15" ry="5.8"/><ellipse transform="rotate(120 16 16)" cx="16" cy="16" rx="15" ry="5.8"/></g><circle cx="16" cy="16" r="3" fill="#64dafa"/>'},
    {name:'Flask',title:'Web and desktop applications',text:'I used Flask for FareSentry and the web version of my plant classifier. I also use Django and build desktop interfaces with Tkinter.',tone:'#f4f4f4',
      icon:'<g fill="none" stroke="#242629" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"><path d="M11 3h10m-8 0v9L4 25q-2 4 3 4h18q5 0 3-4l-9-13V3M9 18q5 3 13 0M13 8h3"/></g><circle cx="15" cy="24" r="1.6"/><circle cx="20" cy="22" r="1.1"/>'},
    {name:'SQL',title:'Data and databases',text:'I work with SQL, PostgreSQL and Firebase. I use basic data visualisation to explore patterns and present results.',tone:'#e1e9ff',
      icon:'<g fill="#4767b2" stroke="white" stroke-width="1.5"><path d="M4 7v18a12 5 0 0 0 24 0V7Z"/><ellipse cx="16" cy="7" rx="12" ry="5"/><path fill="none" d="M4 13a12 5 0 0 0 24 0M4 19a12 5 0 0 0 24 0"/></g>'},
    {name:'ESP32',title:'Sensors and microcontrollers',text:'I work with the ESP32, ESP8266, Raspberry Pi Pico, DHT11, MAX30102 and ADXL345. My monitoring system shows live readings on a 16 × 2 LCD.',tone:'#1b3830',
      icon:'<g fill="none" stroke="#ade8c0" stroke-linecap="round" stroke-width="1.8"><rect x="6" y="6" width="20" height="20" rx="4"/><path d="M10 3v3m6-3v3m6-3v3M10 26v3m6-3v3m6-3v3M3 10h3m-3 6h3m-3 6h3m20-12h3m-3 6h3m-3 6h3"/><rect x="11" y="11" width="10" height="10" rx="1"/></g>'}
  ],
  projects: [
    {title:'Where Am I?',summary:'A browser map that shows your coordinates and location accuracy in metres.',detail:'I combined the HTML5 Geolocation API with Leaflet.js and OpenStreetMap. The map shows latitude, longitude and accuracy in metres, with a message if the browser cannot locate the user.',art:'map'},
    {title:'Health and Environment Monitor',summary:'A sensor system for caregivers of children and older adults.',detail:'I connected sensors to microcontrollers and displayed live health and environmental readings on a 16 × 2 character LCD.',art:'monitor'},
    {title:'Python desktop applications',summary:'Three Tkinter tools for BMI, temperature conversion and simple interest.',detail:'In March 2026 I built a BMI calculator using Indian categories, a Celsius and Fahrenheit converter and a simple interest calculator. Input checks handle missing numbers and invalid heights.',art:'calculator'},
    {title:'The Digital Shelf',summary:'A React.js bookstore with integrated UPI payments.',detail:'I developed a digital bookstore with a React.js frontend and integrated UPI payments into the checkout experience.',art:'shelf'},
    {title:'Code Undercover',summary:'A game that teaches programming through a spy story.',detail:'I created a game-based learning platform where students explore programming concepts through an interactive spy story.',art:'game'}
  ],
  featured: [
    {title:'Plant Disease Detection System',detail:'In March 2026 I built a convolutional neural network with TensorFlow to identify plant diseases from images. I connected it to a Flask web interface and a Tkinter desktop application.'},
    {title:'FareSentry (Global Flight Track)',detail:'In November 2024 I deployed a Python and Flask application on Render. It uses the Google Flights engine through SerpApi to compare domestic and international fares, airlines and flight durations. It accepts cities or airport codes and handles invalid routes and API limits.'}
  ],
  events: [
    ['Gen AI Exchange Hackathon 2025','I took part in this technical event sponsored by Google Cloud.'],
    ['Aarohan 1.0','I competed in a national 24-hour hackathon organised by CSI RAIT.'],
    ['India AI Impact Buildathon','I participated in the buildathon organised by HCL GUVI.'],
    ['Game X Innovate Hacksprint v7.0','I took part with a development team.']
  ],
  education: [
    ['Artificial Intelligence & Machine Learning','Third-year student'],
    ['Class XII · Higher Secondary Certificate','Saket Gyanpeeths Saket College of Management, Thane'],
    ['Class X · Secondary School Certificate','New Modern English High School'],
    ['Languages','English, Hindi and Marathi']
  ],
  milestones: [
    ['2022 · Certifications','Sololearn in August and Global Academy for Information Technology in September.'],
    ['2024 · FareSentry','I built a flight search application with Python and Flask.'],
    ['2025 · Learning and hackathons','I received certifications from Scaler and SkillEcted and participated in the Gen AI Exchange Hackathon.'],
    ['2026 · Image classification','I connected a TensorFlow model to web and desktop interfaces for plant disease detection.']
  ]
};
