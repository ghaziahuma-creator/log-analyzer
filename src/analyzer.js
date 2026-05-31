import parseLine from "./parser.js";
import path from "path";
import fs from "fs";

const filePath = path.join(process.cwd(), "logs", "sample.log");
let skippedCount=0;
let validLogs = []

const data=fs.readFileSync(filePath, "utf8");

data.split("\n").forEach((line)=>{
 const result = parseLine(line);
 if(result=== null){
    skippedCount++;
 }else{
     validLogs.push(result);
 }
});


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