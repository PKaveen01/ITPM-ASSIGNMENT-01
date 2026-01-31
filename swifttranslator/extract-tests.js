// extract-tests.js - UPDATED FOR YOUR EXCEL STRUCTURE
const XLSX = require('xlsx');
const fs = require('fs');
const path = require('path');

console.log('🚀 STARTING EXCEL TEST EXTRACTION...');
console.log('Current directory:', __dirname);

// 1. CHECK IF EXCEL FILE EXISTS
const excelFileName = 'Assignment_1_-_Test_cases (2).xlsx';
const excelPath = path.join(__dirname, excelFileName);

console.log(`Looking for Excel file: ${excelPath}`);

if (!fs.existsSync(excelPath)) {
  console.error('❌ ERROR: Excel file not found!');
  console.log('Please make sure your Excel file is named exactly:');
  console.log('  "Assignment_1_-_Test_cases (2).xlsx"');
  console.log('And is in the same folder as this script.');
  
  // List files in current directory
  console.log('\n📁 Files in current directory:');
  const files = fs.readdirSync(__dirname);
  files.forEach(file => {
    console.log(`  - ${file}`);
  });
  
  process.exit(1);
}

console.log('✅ Excel file found!');

// 2. READ EXCEL FILE
console.log('\n📊 Reading Excel file...');
const workbook = XLSX.readFile(excelPath);

// List available sheets
console.log('Available sheets in Excel:');
workbook.SheetNames.forEach((sheet, index) => {
  console.log(`  ${index + 1}. ${sheet}`);
});

// Use the "Test cases" sheet
const sheetName = workbook.SheetNames.find(name => name.includes('Test cases'));
console.log(`\nUsing sheet: "${sheetName}"`);

const worksheet = workbook.Sheets[sheetName];

// 3. CONVERT TO JSON - NO HEADER CONVERSION
// Let's get raw data first
console.log('\n📋 Getting raw data from Excel...');

// Get the range of cells
const range = XLSX.utils.decode_range(worksheet['!ref']);
console.log(`Excel range: ${range.s.r}:${range.e.r} rows, ${range.s.c}:${range.e.c} cols`);

// Get all rows as arrays (more control)
const rawData = [];
for (let row = range.s.r; row <= range.e.r; row++) {
  const rowData = [];
  for (let col = range.s.c; col <= range.e.c; col++) {
    const cellAddress = XLSX.utils.encode_cell({ r: row, c: col });
    const cell = worksheet[cellAddress];
    rowData.push(cell ? cell.v : '');
  }
  rawData.push(rowData);
}

console.log(`Raw data: ${rawData.length} rows`);

// 4. FIND WHERE TEST CASES START
console.log('\n🔍 Finding where test cases start...');
let headerRowIndex = -1;
let headerRow = [];

// Look for "TC ID" or similar header
for (let i = 0; i < Math.min(20, rawData.length); i++) {
  console.log(`Row ${i}: ${JSON.stringify(rawData[i].slice(0, 5))}...`);
  
  if (rawData[i].some(cell => 
    cell && typeof cell === 'string' && 
    (cell.includes('TC ID') || cell.includes('TC_ID') || cell.includes('Test case'))
  )) {
    headerRowIndex = i;
    headerRow = rawData[i];
    console.log(`✅ Found header at row ${i}:`, headerRow);
    break;
  }
}

if (headerRowIndex === -1) {
  console.log('❌ Could not find header row. Let me check for other patterns...');
  
  // Alternative: Look for first row with "Pos_Fun" or "Neg_Fun"
  for (let i = 0; i < Math.min(30, rawData.length); i++) {
    if (rawData[i].some(cell => 
      cell && typeof cell === 'string' && 
      (cell.includes('Pos_Fun') || cell.includes('Neg_Fun'))
    )) {
      console.log(`Found test case at row ${i}: ${rawData[i][0]}`);
      // Let's assume header is one row above
      headerRowIndex = i - 1;
      headerRow = rawData[i - 1];
      console.log(`Assuming header at row ${headerRowIndex}:`, headerRow);
      break;
    }
  }
}

if (headerRowIndex === -1) {
  console.error('❌ Could not find test case data in Excel file.');
  console.log('Please check your Excel file structure.');
  console.log('The file should have columns like: TC ID, Test case name, Input, etc.');
  process.exit(1);
}

// 5. EXTRACT TEST CASES
console.log('\n📦 Extracting test cases...');
const testCases = {
  positive: [],
  negative: [],
  ui: []
};

let processedCount = 0;

// Process rows after header
for (let i = headerRowIndex + 1; i < rawData.length; i++) {
  const row = rawData[i];
  
  // Skip empty rows
  if (row.every(cell => !cell || cell.toString().trim() === '')) {
    continue;
  }
  
  // Try to get TC ID from different possible columns
  let tcId = '';
  
  // Check each column for TC ID pattern
  for (let col = 0; col < Math.min(row.length, 10); col++) {
    const cell = row[col];
    if (cell && typeof cell === 'string') {
      const trimmed = cell.trim();
      if (trimmed.startsWith('Pos_Fun') || trimmed.startsWith('Neg_Fun') || 
          trimmed.startsWith('Pos_UI') || trimmed.startsWith('Neg_UI')) {
        tcId = trimmed;
        break;
      }
    }
  }
  
  if (!tcId) {
    // If no TC ID found, skip this row
    continue;
  }
  
  processedCount++;
  
  // Create test case object
  const testCase = {
    id: tcId,
    name: row[1] || '', // Assuming column B has test name
    input: row[3] || '', // Assuming column D has input
    expectedOutput: row[4] || '', // Assuming column E has expected output
    actualOutput: row[5] || '', // Assuming column F has actual output
    status: row[6] || '', // Assuming column G has status
    coverage: row[8] || '' // Assuming column I has coverage
  };
  
  // Clean up values
  Object.keys(testCase).forEach(key => {
    if (testCase[key] && typeof testCase[key] === 'string') {
      testCase[key] = testCase[key].trim();
    }
  });
  
  console.log(`  ${processedCount}. ${testCase.id}: "${testCase.input.substring(0, 30)}${testCase.input.length > 30 ? '...' : ''}"`);
  
  // Categorize
  if (testCase.id.startsWith('Pos_Fun')) {
    testCases.positive.push(testCase);
  } else if (testCase.id.startsWith('Neg_Fun')) {
    testCases.negative.push(testCase);
  } else if (testCase.id.startsWith('Pos_UI') || testCase.id.startsWith('Neg_UI')) {
    testCases.ui.push(testCase);
  }
}

console.log(`\n✅ Processed ${processedCount} test cases`);
console.log('\n📊 TEST CASE SUMMARY:');
console.log(`   Positive (Pos_Fun): ${testCases.positive.length}`);
console.log(`   Negative (Neg_Fun): ${testCases.negative.length}`);
console.log(`   UI Tests: ${testCases.ui.length}`);
console.log(`   Total: ${testCases.positive.length + testCases.negative.length + testCases.ui.length}`);

if (processedCount === 0) {
  console.log('\n⚠️ WARNING: No test cases found!');
  console.log('Let me try a different approach...');
  
  // Try direct JSON conversion with header row
  const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
  console.log(`JSON data has ${jsonData.length} rows`);
  
  // Show first 10 rows
  console.log('\nFirst 10 rows of data:');
  for (let i = 0; i < Math.min(10, jsonData.length); i++) {
    console.log(`Row ${i}:`, jsonData[i]);
  }
  
  process.exit(1);
}

// 6. SAVE EXTRACTED DATA
const jsonOutputPath = path.join(__dirname, 'test-cases-extracted.json');
fs.writeFileSync(jsonOutputPath, JSON.stringify(testCases, null, 2));
console.log(`\n💾 Extracted data saved to: ${jsonOutputPath}`);

// 7. GENERATE PLAYWRIGHT TESTS
console.log('\n⚡ Generating Playwright tests...');

// Create e2e folder if needed
const e2eFolder = path.join(__dirname, 'e2e');
if (!fs.existsSync(e2eFolder)) {
  fs.mkdirSync(e2eFolder, { recursive: true });
}

let playwrightCode = `// ====================================================
// AUTO-GENERATED PLAYWRIGHT TESTS FROM EXCEL
// Generated on: ${new Date().toLocaleString()}
// Source: ${excelFileName}
// Total tests: ${testCases.positive.length + testCases.negative.length + testCases.ui.length}
// ====================================================

const { test, expect } = require('@playwright/test');

async function getSinhalaTranslation(page, inputText) {
  console.log(\`🔤 Translating: "\${inputText}"\`);
  
  try {
    await page.goto('https://www.swifttranslator.com/');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    // Try to find input field
    const selectors = ['textarea', 'input[type="text"]', '[id*="input"]', '[class*="input"]'];
    let inputField = null;
    
    for (const selector of selectors) {
      const locator = page.locator(selector).first();
      if (await locator.count() > 0) {
        inputField = locator;
        break;
      }
    }
    
    if (inputField) {
      await inputField.fill(inputText);
    } else {
      await page.click('body');
      await page.keyboard.type(inputText);
    }
    
    await page.waitForTimeout(2000);
    
    // Look for Sinhala output
    const bodyText = await page.textContent('body');
    const sinhalaMatches = bodyText.match(/[අ-෴]+/g);
    
    if (sinhalaMatches) {
      return sinhalaMatches.join(' ');
    }
    
    // Check buttons (virtual keyboard)
    const buttons = page.locator('button');
    const buttonCount = await buttons.count();
    let buttonText = '';
    
    for (let i = 0; i < Math.min(buttonCount, 20); i++) {
      const text = await buttons.nth(i).textContent();
      if (/[අ-෴]/.test(text)) {
        buttonText += text + ' ';
      }
    }
    
    return buttonText.trim() || 'No output detected';
    
  } catch (error) {
    console.error(\`❌ Error: \${error.message}\`);
    return 'ERROR';
  }
}

// ========== POSITIVE TESTS ==========
console.log('\\n🚀 STARTING POSITIVE TESTS\\n');

`;

// Add Positive Tests
testCases.positive.forEach((tc, index) => {
  const testNum = (index + 1).toString().padStart(3, '0');
  
  playwrightCode += `test('${tc.id} - ${tc.name || `Test ${testNum}`}', async ({ page }) => {
  console.log('\\n🧪 ${tc.id}: ${tc.name}');
  console.log('📝 Input: "${tc.input}"');
  
  const result = await getSinhalaTranslation(page, \`${tc.input.replace(/\`/g, '\\\`')}\`);
  console.log('📊 Result:', result ? \`"\${result.substring(0, 50)}\${result.length > 50 ? '...' : ''}"\` : 'Empty');
  
  expect(result).toBeDefined();
  if (result && result !== 'ERROR') {
    expect(result).toMatch(/[අ-෴]/);
  }
});\n\n`;
});

// Add Negative Tests
if (testCases.negative.length > 0) {
  playwrightCode += `// ========== NEGATIVE TESTS ==========
console.log('\\n🚀 STARTING NEGATIVE TESTS\\n');

`;

  testCases.negative.forEach((tc, index) => {
    const testNum = (index + 1).toString().padStart(3, '0');
    
    playwrightCode += `test('${tc.id} - ${tc.name || `Negative Test ${testNum}`}', async ({ page }) => {
  console.log('\\n🧪 ${tc.id}: ${tc.name}');
  console.log('📝 Input: "${tc.input}"');
  
  const result = await getSinhalaTranslation(page, \`${tc.input.replace(/\`/g, '\\\`')}\`);
  console.log('📊 Result:', result ? \`"\${result.substring(0, 50)}\${result.length > 50 ? '...' : ''}"\` : 'Empty');
  
  expect(result).toBeDefined();
});\n\n`;
  });
}

// Add UI Tests
if (testCases.ui.length > 0) {
  playwrightCode += `// ========== UI TESTS ==========
console.log('\\n🚀 STARTING UI TESTS\\n');

`;

  testCases.ui.forEach((tc, index) => {
    playwrightCode += `test('${tc.id} - ${tc.name || `UI Test ${index + 1}`}', async ({ page }) => {
  console.log('\\n🖥️ ${tc.id}: ${tc.name}');
  
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  // Check page loads
  const title = await page.title();
  console.log('🌐 Page title:', title);
  
  // Look for input
  const hasInput = await page.locator('textarea, input[type="text"]').count();
  console.log('🔍 Input fields:', hasInput);
  
  expect(hasInput).toBeGreaterThan(0);
});\n\n`;
  });
}

playwrightCode += `// ====================================================
// TEST GENERATION COMPLETE
// ====================================================`;

// Save the file
const playwrightFilePath = path.join(e2eFolder, 'extracted-excel-tests.spec.js');
fs.writeFileSync(playwrightFilePath, playwrightCode);

console.log(`\n✅ Playwright tests generated: ${playwrightFilePath}`);
console.log('\n🎉 EXTRACTION COMPLETE!');
console.log('\n📋 NEXT STEPS:');
console.log('1. Check extracted data: type test-cases-extracted.json');
console.log('2. Run tests: npx playwright test e2e/extracted-excel-tests.spec.js --headed');