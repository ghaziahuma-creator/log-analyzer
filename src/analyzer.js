import parseLine from "./parser.js";
import path from "path";
import fs from "fs";


const filePath = path.join(process.cwd(), process.argv[2]);
if (!process.argv[2]) {
    console.log("Please provide a log file path.");
    process.exit(1);
}
let skippedCount=0;
let validLogs = []

let data;
try {
    data=fs.readFileSync(filePath, "utf8");
} catch (error) {
    console.log("File not found.");
}



data.split("\n").forEach((line)=>{
 const result = parseLine(line);
 if(result=== null){
    skippedCount++;
 }else{
     validLogs.push(result);
 }
});

//console.log(validLogs);
console.log("Skipped count " + skippedCount);


const endpointMap = {};

validLogs.forEach((log)=>{
    if(!endpointMap[log.endpoint] || log.duration > endpointMap[log.endpoint]){
        endpointMap[log.endpoint]=log.duration;
    }
});

const storedEndpoints = Object.entries(endpointMap).map(([endpoint, duration])=>({endpoint, duration})).sort((a,b)=> b.duration-a.duration);

console.log("\nTop Slowest Endpoints:\n");

storedEndpoints.slice(0,5).forEach((item)=>{
    console.log(`${item.endpoint} -> ${item.duration}ms`)
});

const failedIpMap = {};

validLogs.forEach((log)=>{
    if(log.status >=400){
     if( !failedIpMap[log.ip]){
        failedIpMap[log.ip]=1;
     }else{
        failedIpMap[log.ip]++;
     }
    }
})

const storedIP= Object.entries(failedIpMap).map(([ip, failCount])=>({ip, failCount})).sort((a,b)=> b.failCount-a.failCount);

console.log("Top Failed IPs:")
storedIP.slice(0,5).forEach((item)=>{
    console.log(`${item.ip} -> ${item.failCount}`)
});

const endpointStats = {};

validLogs.forEach((log)=>{
if(!endpointStats[log.endpoint]){
    endpointStats[log.endpoint] = {
    total: 0,
    failed: 0
};
}
 endpointStats[log.endpoint].total++;
if(log.status>=400){
   endpointStats[log.endpoint].failed++;  
}    
})

const storedStats= Object.entries(endpointStats).map(([endpoint,stats])=>({endpoint :endpoint,errorRate: (stats.failed/stats.total)*100})).sort((a, b) => b.errorRate - a.errorRate)

console.log("\nError Rate Per Endpoint:\n");

storedStats.forEach((item) => {
    console.log(
        `${item.endpoint} -> ${item.errorRate.toFixed(2)}%`
    );
});

//console.log(process.argv);