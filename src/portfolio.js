/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Syed Sarmad",
  title: "Hi all, I'm Sarmad",
  subTitle: emoji(
    "Software Engineering student passionate about modern web development. Skilled in the MERN Stack, with a focus on building clean, user-friendly applications and continuously exploring new technologies to grow as a Full-Stack Developer."
  ),
resumeLink: "assets/images/Syed Sarmad CV U.pdf", // Set to empty to hide the button
displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/sarmadarshad321",
  linkedin: "https://www.linkedin.com/in/syedsarmadarshad/",
  gmail: "syedsarmad4903@gmail.com",
  // gitlab: "https://gitlab.com/saadpasta",
  // facebook: "https://www.facebook.com/saad.pasta7",
  // medium: "https://medium.com/@saadpasta",
  // stackoverflow: "https://stackoverflow.com/users/10422806/saad-pasta",
  // Instagram, Twitter and Kaggle are also supported in the links!
  // To customize icons and social links, tweak src/components/SocialMedia
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "What I do",
  subTitle: "CRAZY FULL STACK DEVELOPER WHO WANTS TO EXPLORE EVERY TECH STACK",
  skills: [
    emoji(
      "⚡ Develop highly interactive Front end / User Interfaces for your web and mobile applications"
    ),
    emoji("⚡ Progressive Web Applications ( PWA ) in normal and SPA Stacks"),
    emoji(
      "⚡ Integration of third party services such as Firebase/ AWS / Digital Ocean"
    )
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    {
      skillName: "html-5",
      fontAwesomeClassname: "fab fa-html5"
    },
    {
      skillName: "css3",
      fontAwesomeClassname: "fab fa-css3-alt"
    },
    {
      skillName: "JavaScript",
      fontAwesomeClassname: "fab fa-js"
    },
    {
      skillName: "reactjs",
      fontAwesomeClassname: "fab fa-react"
    },
    {
      skillName: "nodejs",
      fontAwesomeClassname: "fab fa-node"
    },
    {
      skillName: "npm",
      fontAwesomeClassname: "fab fa-npm"
    },
    {
      skillName: "firebase",
      fontAwesomeClassname: "fas fa-fire"
    },

  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    
    {
      schoolName: "Sir Syed University Of Engineering And technology",
      subHeader: "Bachelor of Science in Software Engineering",
      duration: "October 2023 - July 2027",
      desc: "Top 10% | Software Engineering & OS.",
      descBullets: [
  "Responsive websites",
  "JavaScript & React",
  "Vercel & GitHub"
],

    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: true, //Set it to true to show Proficiency Section
  experience: [
    {
      Stack: "Frontend/Design", //Insert stack or technology you have experience in
      progressPercentage: "90%" //Insert relative proficiency in percentage
    },
    {
      Stack: "Backend",
      progressPercentage: "70%"
    },
    {
      Stack: "Programming",
      progressPercentage: "60%"
    }
  ],
  displayCodersrank: false // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
};

// Work experience section

const workExperiences = {
 display: true, // Show section
  experience: [
    {
      role: "Full Stack Developer (Student Projects)",
      company: "Sir Syed University",
      // companylogo: require("./assets/images/ssuetLogo.png"),
      date: "2023 – Present",
      desc: "Working on multiple academic and personal projects to build strong skills in MERN Stack and modern web development.",
      descBullets: [
        "Developed responsive websites using HTML, CSS, and JavaScript",
        "Built small React apps to practice state management and APIs"
      ]
    },
    {
     role: "Front-End Developer (Practice Projects)",
  company: "Personal / University Projects",
  // companylogo: require("./assets/images/quoraLogo.png"),
  date: "2023 – 2024",
  desc: "Worked on different frontend projects during university and self-learning. Focused on building responsive and interactive UI with modern tools.",
    },
    {
     role: "Web Development Intern (Remote Projects)",
      company: "Self Learning / Freelance Practice",
      // companylogo: require("./assets/images/codeLogo.png"),
      date: "2024 – Present",
      desc: "Hands-on practice with real-world coding challenges and mock client projects.",
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */
const openSource = {
  showGithubProfile: "false", // Github profile off
  display: false // Section hide ho jayega
};

// Some big projects you have worked on

const bigProjects = {
  title: "Big Projects",
  subtitle: "SOME OF MY PROJECTS HOSTED ONLINE",
  projects: [
    {
      // image: require("./assets/images/snakeGame.png"), // optional: screenshot add karna ho to
      projectName: "Snake Game",
      projectDesc: "A classic snake game built using HTML, CSS, and JavaScript.",
      footerLink: [
        {
          name: "GitHub",
          url: "https://github.com/sarmadarshad321/Snake-Game"
        },
        {
          name: "Live Demo (Vercel)",
          url: "https://snake-game-chi-eight.vercel.app/"
        }
      ]
    },
    {
      // image: require("./assets/images/ticTacToe.png"),
      projectName: "Tic Tac Toe",
      projectDesc: "A fun Tic Tac Toe game with a responsive design and simple UI.",
      footerLink: [
        {
          name: "GitHub",
          url: "https://github.com/sarmadarshad321/Tic-tac-toe"
        },
        {
          name: "Live Demo (Vercel)",
          url: "https://tic-tac-toe-sigma-bay.vercel.app/"
        }
      ]
    },
    {
      // image: require("./assets/images/todoApp.png"),
      projectName: "Todo App",
      projectDesc: "A simple and efficient Todo App to manage daily tasks.",
      footerLink: [
        {
          name: "GitHub",
          url: "https://github.com/sarmadarshad321/Todo-App"
        },
        {
          name: "Live Demo (Vercel)",
          url: "https://todo-app-zeta-gray.vercel.app/"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("Achievements And Certifications 🏆 "),
  subtitle:
    "Achievements, Certifications, Award Letters and Some Cool Stuff that I have done !",

  achievementsCards: [
    {
      title: "CSS Certification",
      subtitle:
        "Successfully completed CSS Certification and gained strong understanding of styling, layouts, and responsive web design.",
      // image: require("./assets/images/cssLogo.png"),
      // imageAlt: "CSS Certification Logo",
      footerLink: [
        {
          name: "View Certification",
          url: "https://drive.google.com/file/d/1_LktP_1ZAvikcFx38NSuxWZxRTlw0Pps/view?usp=drive_link"
        }
      ]
    },
    {
      title: "JavaScript Essentials",
      subtitle:
        "Earned JavaScript Essentials Certification covering fundamentals, DOM, and ES6+ concepts.",
      // image: require("./assets/images/jsLogo.png"),
      // imageAlt: "JavaScript Certification Logo",
      footerLink: [
        {
          name: "View Certification",
          url: "https://drive.google.com/file/d/1Sq25yi8WGiwFgKSYS6h3JVmr1XmctmGE/view?usp=drive_link"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};


// Blogs Section

const blogSection = {
  display: false
};

// Talks Sections
const talkSection = {
  display: false // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "I LOVE TO TALK ABOUT MYSELF AND TECHNOLOGY",

  podcast: [
    "https://anchor.fm/codevcast/embed/episodes/DevStory---Saad-Pasta-from-Karachi--Pakistan-e9givv/a-a15itvo"
  ],
  display: false // false kar do to pura section gayab
};


// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",

  // Please Provide with Your Podcast embeded Link
  display: true // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle:
    "Discuss a project or just want to say hi? My Inbox is open for all.",
  number: "+92-3302040680",
  email_address: "syedsarmad4903@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "twitter", //Replace "twitter" with your twitter username without @
  display: true // Set true to display this section, defaults to false
};

const isHireable = false; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
