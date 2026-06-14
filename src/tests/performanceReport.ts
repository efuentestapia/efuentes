import { runLoadTest } from './loadTest';
import { logService } from '../services/logService';
import fs from 'fs';

async function generatePerformanceReport() {
  logService.info('Generating performance report');

  const startTime = performance.now();
  await runLoadTest();
  const endTime = performance.now();

  const totalDuration = endTime - startTime;
  const logs = logService.getLogs();

  const report = `
Performance Report for BiblicalSoftware

Total test duration: ${totalDuration.toFixed(2)} ms

1. Complex Exegetical Analysis:
   Duration: ${logs.find(log => log.message.includes('Exegetical analysis completed'))?.data.duration.toFixed(2)} ms
   Operations: 100 analyses

2. Simultaneous SQLite Queries:
   Duration: ${logs.find(log => log.message.includes('Database queries completed'))?.data.duration.toFixed(2)} ms
   Operations: 1000 queries

3. Chart Generation and AI Processing:
   Duration: ${logs.find(log => log.message.includes('Chart generation and AI processing completed'))?.data.duration.toFixed(2)} ms
   Operations: 10 iterations (each with 2 charts and 1 AI analysis)

Detailed Log:
${logs.map(log => `[${log.timestamp}] ${log.level}: ${log.message}`).join('\n')}

Recommendations:
1. Optimize the exegetical analysis algorithm to reduce processing time.
2. Implement database indexing and query optimization for faster SQLite queries.
3. Consider implementing caching mechanisms for frequently accessed data.
4. Optimize chart generation process, possibly by using web workers for background processing.
5. Investigate potential bottlenecks in AI processing and consider model optimization or quantization.
`;

  fs.writeFileSync('performance_report.txt', report);
  logService.info('Performance report generated and saved to performance_report.txt');
}

export { generatePerformanceReport };

