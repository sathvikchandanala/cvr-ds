
//const resources = [];

//export default resources;

/*

const resources = [
  {
    id: 1,
    semester: "I-I",
    fullName: "First Year - First Semester",
    subjects: [
      {
        id: 101,
        code: "PSC",
        name: "Problem Solving Through C",
        icon: "💻",
        faculty: "Dr. ABC",
        resources: {
          notes: [],
          ppt: [],
          lab: [],
          videos: [],
          books: [],
          papers: [],
          syllabus: [],
          assignments: [],
        },
      },
    ],
  },

  {
    id: 2,
    semester: "I-II",
    fullName: "First Year - Second Semester",
    subjects: [],
  },

  // Remaining semesters...
];

export default resources;

*/



const emptyResources = {
 // notes: [],
  ppt: [],
  //lab: [],
  //videos: [],
  //books: [],
  papers: [],
  //syllabus: [],
  //assignments: [],
};

const resources = [
  {
    id: 1,
    semester: "I-I",
    fullName: "First Year - First Semester",
    subjects: [
      {
        id: 101,
        code: "PSC",
        name: "Problem Solving Through C",
        icon: "💻",
        faculty: "",
         resources: { 
ppt: [{ title: "PPS PPT", file: "https://drive.google.com/drive/folders/1Hiju2UA2xAueEZ_CnGzxP9o-zGyn7Al3?usp=sharing" }],
         

 },
      },

     {
        id: 102,
        code: "ESWI",
        name: "Essentials of System and Web Interfacing",
        icon: "📘",
        faculty: "",
      resources: { 
ppt: [{ title: "ESWI PPT", file: "https://drive.google.com/drive/folders/1Hiju2UA2xAueEZ_CnGzxP9o-zGyn7Al3?usp=sharing" }],
         

 },
      },
    ],
  },

  {
    id: 2,
    semester: "I-II",
    fullName: "First Year - Second Semester",
    subjects: [
      {
        id: 201,
        code: "DS",
        name: "Data Structures through C",
        icon: "📊",
        faculty: "",
   resources: { 
ppt: [{ title: "DST C PPT", file: "https://drive.google.com/drive/folders/1Hiju2UA2xAueEZ_CnGzxP9o-zGyn7Al3?usp=sharing" }],
         

 },

      },   {
        id: 202,
        code: "PFC",
        name: "Python for Computing",
        icon: "☕",
        faculty: "",
   resources: { 
ppt: [{ title: "PFC PPT", file: "https://drive.google.com/drive/folders/1Hiju2UA2xAueEZ_CnGzxP9o-zGyn7Al3?usp=sharing" }],
         

 },

      },   ],
  },

  {
    id: 3,
    semester: "II-I",
    fullName: "Second Year - First Semester",
    subjects: [
      {
        id: 301,
        code: "DBMS",
        name: "Database Management Systems",
        icon: "🗄️",
        faculty: "",
               resources: { 
ppt: [{ title: "DBMS PPT", file: "https://drive.google.com/drive/folders/1maED30xx74ZLDh0LznczTc2GEPIu9X_9?usp=sharing" }],
         

 },
      },

{
        id: 302,
        code: "Java",
        name: "Java Programming",
        icon: "☕",
        faculty: "",
         resources: { 
ppt: [{ title: "Java PPT", file: "https://drive.google.com/drive/folders/1maED30xx74ZLDh0LznczTc2GEPIu9X_9?usp=sharing" }],
         

 },
      },


{
        id: 303,
        code: "COA",
        name: "Computer Organization and Architecture",
        icon: "📈",
        faculty: "",
         resources: { 
ppt: [{ title: "COA PPT", file: "https://drive.google.com/drive/folders/1maED30xx74ZLDh0LznczTc2GEPIu9X_9?usp=sharing" }],
         

 },
      },


      {
        id: 304,
        code: "SE",
        name: "Software Engineering",
        icon: "🌐",
        faculty: "",
           resources: { 
ppt: [{ title: "SE PPT", file: "https://drive.google.com/drive/folders/1maED30xx74ZLDh0LznczTc2GEPIu9X_9?usp=sharing" }],
         

 },
      },




    ],
  },

  {
    id: 4,
    semester: "II-II",
    fullName: "Second Year - Second Semester",
    subjects: [
      {
        id: 402,
        code: "DAA",
        name: "Design and Analysis of Algorithms",
        icon: "📈",
        faculty: "",
         resources: { 
ppt: [{ title: "DAA PPT", file: "https://drive.google.com/drive/folders/1maED30xx74ZLDh0LznczTc2GEPIu9X_9?usp=sharing" }],
         

 },
      },


{
        id: 403,
        code: "ADSJ",
        name: "Advanced Data Structures through Java",
        icon: "📈",
        faculty: "",
         resources: { 
ppt: [{ title: "ADSJ PPT", file: "https://drive.google.com/drive/folders/1maED30xx74ZLDh0LznczTc2GEPIu9X_9?usp=sharing" }],
         

 },
      },



{
        id: 405,
        code: "OS",
        name: "Operating Systems",
        icon: "📈",
        faculty: "",
        resources: { 
ppt: [{ title: "OS PPT", file: "https://drive.google.com/drive/folders/1maED30xx74ZLDh0LznczTc2GEPIu9X_9?usp=sharing" }],
         

 },
      },





    ],
  },

  {
    id: 5,
    semester: "III-I",
    fullName: "Third Year - First Semester",
    subjects: [
      {
        id: 501,
        code: "WT",
        name: "Web Technologies",
        icon: "🌍",
        faculty: "Mrs. S.Vineela Krishna and Mr.M Yaseen Pasha",
        resources: { 
 ppt: [{ title: "Web Technologies PPT", file: "https://drive.google.com/drive/folders/1NhX6rRhLTznkk4ox_yQi5f1PVTYnGMuz?usp=sharing" }],
        
papers: [{ title: "Web Technologies Previous Papers", file: "https://drive.google.com/drive/folders/1nZcmw0X_Qi3JDUar8j8sy1buTTdduTww?usp=drive_link" }],


 },
      },
      {
        id: 502,
        code: "CN",
        name: "Computer Networks",
        icon: "🛠️",
        faculty: "Dr Shaik JanBasha",
        resources: { 
ppt: [{ title: "Computer Networks PPT", file: "https://drive.google.com/drive/folders/1ZlqMzxxGaCfOk4wchUzRl18pyO7C45sS?usp=sharing" }],
         

 },
      },

{
        id: 503,
        code: "ATCD",
        name: "Automata Theory and Compiler Design",
        icon: "🛠️",
        faculty: "Dr Afreen Fatima",
        resources: { 
 ppt: [{ title: "Compiler Design PPT", file: "https://drive.google.com/drive/folders/1ksssWfepx328_EjIcuEtFcYmst1z5Exe?usp=sharing" }],
        
},
      },


{
        id: 504,
        code: "IDA",
        name: "Introduction to Data Analysis",
        icon: "🛠️",
        faculty: "",
        resources: {  
ppt: [{ title: "IDA PPT", file: "https://drive.google.com/drive/folders/1Ei6Kyw13V96yPqkOFQoz0OxAruDpzCBg?usp=drive_link" }],
         
 },
      },



    ],
  },

  {
    id: 6,
    semester: "III-II",
    fullName: "Third Year - Second Semester",
    subjects: [
      {
        id: 601,
        code: "PA",
        name: "Predictive Analytics",
        icon: "🤖",
        faculty: "",
        resources: { ...emptyResources },
      },
      {
        id: 602,
        code: "ML",
        name: "Machine Learning",
        icon: "🧠",
        faculty: "",
        resources: { ...emptyResources },
      },

 {
        id: 603,
        code: "BDA",
        name: "Big Data Analytics",
        icon: "🧠",
        faculty: "",
        resources: { ...emptyResources },
      },


{
        id: 604,
        code: "FCC",
        name: "Fundamentals of Cloud Computing",
        icon: "🧠",
        faculty: "",
        resources: { ...emptyResources },
      },







    ],
  },

  {
    id: 7,
    semester: "IV-I",
    fullName: "Fourth Year - First Semester",
    subjects: [
      {
        id: 701,
        code: "WASMA",
        name: "Web and Social Media Analytics",
        icon: "🧠",
        faculty: "",
 resources: { 
 ppt: [{ title: "Web and Social Media Analytics PPT", file: "https://drive.google.com/drive/folders/1zaqUvAMqFmZPgJmQAMdEW1U-mSRhspAN?usp=drive_link" }],
        
},
      },
         {
        id: 702,
        code: "IDL",
        name: "Introduction to Deep Learning",
        icon: "📊",
        faculty: "",
 resources: { 
 ppt: [{ title: "Introduction to Deep Learning PPT", file: "https://drive.google.com/drive/u/1/folders/1i8ELEogD2lYn3qfKPNk6K-VFxVRTs6ML" }],
        
},

         },


{
        id: 703,
        code: "NSDB",
        name: "NoSQL Databases",
        icon: "🧠",
        faculty: "",
        resources: { ...emptyResources },
      },












    ],
  },

  {
    id: 8,
    semester: "IV-II",
    fullName: "Fourth Year - Second Semester",
    subjects: [
    /*  {
        id: 801,
        code: "PROJECT",
        name: "Major Project Stage-II",
        icon: "🚀",
        faculty: "",
        resources: { ...emptyResources },
      },
*/      {
        id: 801,
        code: "PE",
        name: "DESIGN PATTERN",
        icon: "🏢",
        faculty: "",
        resources: { 
 ppt: [{ title: "DESIGN PATTERN PPT", file: "https://drive.google.com/drive/folders/1IR0ItGf9d6ehwMDVur7XzZMvP-1t7v9q?usp=drive_link" }],
        
},
      },


     {
        id: 802,
        code: "SNA",
        name: "SOCIAL NETWORK ANALYSIS",
        icon: "🏢",
        faculty: "",
      resources: { 
 ppt: [{ title: "SOCIAL NETWORK ANALYSIS PPT", file: "https://drive.google.com/drive/folders/1dr4tWJbYeXBX56vmiYhvQc0utS5nRARG?usp=drive_link" }],
        
},
      },

     {
        id: 803,
        code: "IRS",
        name: "INFORMATION RETREIVAL SYSTEM",
        icon: "🏢",
        faculty: "",
        resources: { ...emptyResources },
      },












   ],
  },
];

export default resources;
