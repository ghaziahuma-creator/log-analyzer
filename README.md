# Log Analyzer

## 📌 Description
This project reads server log files, parses each line, filters invalid logs, and generates useful analytics.

## 🚀 Features
- Parse raw log lines into structured data
- Skip invalid or broken logs
- Find top slowest endpoints
- Find top failed IP addresses
- Calculate error rate per endpoint
- Generate random log data for testing

## 📂 Project Structure
src/
├── parser.js
├── analyzer.js
├── generateLogs.js

logs/
├── sample.log
├── generated.log

## ▶️ How to Run

### Generate Logs
```bash
node src/generateLogs.js
### Run Analyzer
node src/analyzer.js logs/generated.log