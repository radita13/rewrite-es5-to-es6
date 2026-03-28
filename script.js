// Convert Variables (var → let/const)

// ES5: var developerName = "Radita"; var currentRole = "Junior Frontend Developer";
const developerName = "Radita";           
let currentRole = "Junior Frontend Developer";

console.log("==== let and const ====");
console.log(developerName, "-", currentRole);

// Arrow Functions & Template Literals

// ES5: 
// function introduceProject(name, project) {
//     project = project || "Personal Portfolio"; // ES5 default parameter hack
//     return "Hello, I am " + name + " and I am working on " + project + "."; // String concatenation
// }

// ES6: Arrow function, Template literals (`...`), and Default parameter (project = "Personal Portfolio")
const introduceProject = (name, project = "Personal Portfolio") => {
    return `Hello, I am ${name} and I am working on ${project}.`;
};

console.log("\n==== Arrow Functions, Template Literals, Default Params ====");
console.log(introduceProject(developerName, "Build App Pomodoro Timer"));
console.log(introduceProject(developerName));

// Apply Modern ES6 Features (Destructuring & Spread Operator)
const projectDetails = {
    appName: "Pomodoro Timer",
    techStack: "React & TypeScript",
    year: 2026
};

// ES5:
// var appName = projectDetails.appName;
// var techStack = projectDetails.techStack;

// ES6 Object Destructuring
const { appName, techStack } = projectDetails;

// ES6 Array Destructuring
const frameworks = ["Next.js", "Laravel", "Strapi"];
const [primaryFramework, secondaryFramework] = frameworks;

console.log("\n==== Destructuring ====");
console.log(`Object Destructuring: Building ${appName} with ${techStack}.`);
console.log(`Array Destructuring: Focusing on ${primaryFramework} and ${secondaryFramework}.`);

// Spread Operator 
// Combining Arrays using Spread Operator
const basicTech = ["HTML", "CSS", "JavaScript"];
const advancedTech = ["TypeScript", "Node.js"];

// ES5: var allTech = basicTech.concat(advancedTech);
// ES6 Array Spread Operator
const allTech = [...basicTech, ...advancedTech];

// Combining Objects (Copy & Merge) using Spread Operator
const baseConfig = { theme: "dark", version: "1.0.0" };
// ES5: var userSettings = Object.assign({}, baseConfig, { notifications: true });
// ES6 Object Spread Operator
const userSettings = { ...baseConfig, notifications: true };

console.log("\n==== Spread Operator ====");
console.log("Merged Array:", allTech);
console.log("Merged Object:", userSettings);