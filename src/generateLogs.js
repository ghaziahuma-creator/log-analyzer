import fs from "fs";
import path from "path";
const outputPath = path.join(process.cwd(), "logs",
    "generated.log");


const methods = [
    "GET",
    "POST",
    "PUT",
    "DELETE"
];

const endpoints = [
    "/api/users",
    "/api/orders",
    "/api/products",
    "/api/login",
    "/api/cart"
];

const statusCodes = [
    200,
    201,
    404,
    500,
    503
];
const brokenLogs = [
    "hello world",
    "",
    '{"random":"json"}',
    "broken line",
    "2024-03-15T14:23:01Z abc"
];

const logs=[];
const getRandomItem = (array) => {
    return array[Math.floor(Math.random() * array.length)];
};

for(let i=0 ; i<100; i++){

if (Math.random() < 0.1) {
    // generate broken line
    logs.push(getRandomItem( brokenLogs ))
}else{

const method = getRandomItem(methods);
const endpoint = getRandomItem(endpoints);
const status = getRandomItem(statusCodes);
const timestamp = new Date().toISOString();
const ip = `192.168.1.${Math.floor(Math.random()*254)+1}`;


const duration =
    `${Math.floor(Math.random() * 1951) + 50}ms`;

    const logLine=`${timestamp} ${ip} ${method} ${endpoint} ${status} ${duration}`

    
 logs.push(logLine);
   
        
    }
}

const output=logs.join("\n")
    fs.writeFileSync(outputPath,output);

console.log(`Generated ${logs.length} logs`);
console.log(`Saved to: ${outputPath}`);;