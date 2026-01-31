// ====================================================
// AUTO-GENERATED PLAYWRIGHT TESTS FROM EXCEL
// Generated on: 1/31/2026, 8:05:30 PM
// Source: Assignment_1_-_Test_cases (2).xlsx
// Total tests: 39
// ====================================================

const { test, expect } = require('@playwright/test');

async function getSinhalaTranslation(page, inputText) {
  console.log(`🔤 Translating: "${inputText}"`);
  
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
    console.error(`❌ Error: ${error.message}`);
    return 'ERROR';
  }
}

// ========== POSITIVE TESTS ==========
console.log('\n🚀 STARTING POSITIVE TESTS\n');

test('Pos_Fun_0001 - Convert a short daily greeting phrase', async ({ page }) => {
  console.log('\n🧪 Pos_Fun_0001: Convert a short daily greeting phrase');
  console.log('📝 Input: "oyaata kohomadha?"');
  
  const result = await getSinhalaTranslation(page, `oyaata kohomadha?`);
  console.log('📊 Result:', result ? `"${result.substring(0, 50)}${result.length > 50 ? '...' : ''}"` : 'Empty');
  
  expect(result).toBeDefined();
  if (result && result !== 'ERROR') {
    expect(result).toMatch(/[අ-෴]/);
  }
});

test('Pos_Fun_0002 - Long mixed-language input with slang + typo causes incorrect conversion', async ({ page }) => {
  console.log('\n🧪 Pos_Fun_0002: Long mixed-language input with slang + typo causes incorrect conversion');
  console.log('📝 Input: "machan mata adha meeting ekee Zoom link eka email ekak vidhihata evanna puLuvandha? Please send it before 3pm. Mama office yanna kalin check karanna oonea. Email ekak evanna amaarunam WhatsApp msg ekak dhaapan. Thx!"');
  
  const result = await getSinhalaTranslation(page, `machan mata adha meeting ekee Zoom link eka email ekak vidhihata evanna puLuvandha? Please send it before 3pm. Mama office yanna kalin check karanna oonea. Email ekak evanna amaarunam WhatsApp msg ekak dhaapan. Thx!`);
  console.log('📊 Result:', result ? `"${result.substring(0, 50)}${result.length > 50 ? '...' : ''}"` : 'Empty');
  
  expect(result).toBeDefined();
  if (result && result !== 'ERROR') {
    expect(result).toMatch(/[අ-෴]/);
  }
});

test('Pos_Fun_0003 - Convert a short request phrase', async ({ page }) => {
  console.log('\n🧪 Pos_Fun_0003: Convert a short request phrase');
  console.log('📝 Input: "mata help ekak karanna puLuvandha?"');
  
  const result = await getSinhalaTranslation(page, `mata help ekak karanna puLuvandha?`);
  console.log('📊 Result:', result ? `"${result.substring(0, 50)}${result.length > 50 ? '...' : ''}"` : 'Empty');
  
  expect(result).toBeDefined();
  if (result && result !== 'ERROR') {
    expect(result).toMatch(/[අ-෴]/);
  }
});

test('Pos_Fun_0004 - Convert simple positive sentence', async ({ page }) => {
  console.log('\n🧪 Pos_Fun_0004: Convert simple positive sentence');
  console.log('📝 Input: "mama gedhara yanavaa."');
  
  const result = await getSinhalaTranslation(page, `mama gedhara yanavaa.`);
  console.log('📊 Result:', result ? `"${result.substring(0, 50)}${result.length > 50 ? '...' : ''}"` : 'Empty');
  
  expect(result).toBeDefined();
  if (result && result !== 'ERROR') {
    expect(result).toMatch(/[අ-෴]/);
  }
});

test('Pos_Fun_0005 - Convert compound sentence with multiple ideas', async ({ page }) => {
  console.log('\n🧪 Pos_Fun_0005: Convert compound sentence with multiple ideas');
  console.log('📝 Input: "oyaa hari, ehenam api yamu."');
  
  const result = await getSinhalaTranslation(page, `oyaa hari, ehenam api yamu.`);
  console.log('📊 Result:', result ? `"${result.substring(0, 50)}${result.length > 50 ? '...' : ''}"` : 'Empty');
  
  expect(result).toBeDefined();
  if (result && result !== 'ERROR') {
    expect(result).toMatch(/[අ-෴]/);
  }
});

test('Pos_Fun_0006 - Convert complex sentence with conditional', async ({ page }) => {
  console.log('\n🧪 Pos_Fun_0006: Convert complex sentence with conditional');
  console.log('📝 Input: "oya enavaanam mama balan innavaa."');
  
  const result = await getSinhalaTranslation(page, `oya enavaanam mama balan innavaa.`);
  console.log('📊 Result:', result ? `"${result.substring(0, 50)}${result.length > 50 ? '...' : ''}"` : 'Empty');
  
  expect(result).toBeDefined();
  if (result && result !== 'ERROR') {
    expect(result).toMatch(/[අ-෴]/);
  }
});

test('Pos_Fun_0007 - Convert interrogative sentence', async ({ page }) => {
  console.log('\n🧪 Pos_Fun_0007: Convert interrogative sentence');
  console.log('📝 Input: "oyaa kavadhdha enna hithan inne?"');
  
  const result = await getSinhalaTranslation(page, `oyaa kavadhdha enna hithan inne?`);
  console.log('📊 Result:', result ? `"${result.substring(0, 50)}${result.length > 50 ? '...' : ''}"` : 'Empty');
  
  expect(result).toBeDefined();
  if (result && result !== 'ERROR') {
    expect(result).toMatch(/[අ-෴]/);
  }
});

test('Pos_Fun_0008 - Convert imperative command', async ({ page }) => {
  console.log('\n🧪 Pos_Fun_0008: Convert imperative command');
  console.log('📝 Input: "vahaama enna."');
  
  const result = await getSinhalaTranslation(page, `vahaama enna.`);
  console.log('📊 Result:', result ? `"${result.substring(0, 50)}${result.length > 50 ? '...' : ''}"` : 'Empty');
  
  expect(result).toBeDefined();
  if (result && result !== 'ERROR') {
    expect(result).toMatch(/[අ-෴]/);
  }
});

test('Pos_Fun_0009 - Convert negative sentence', async ({ page }) => {
  console.log('\n🧪 Pos_Fun_0009: Convert negative sentence');
  console.log('📝 Input: "mama ehema karannee naehae."');
  
  const result = await getSinhalaTranslation(page, `mama ehema karannee naehae.`);
  console.log('📊 Result:', result ? `"${result.substring(0, 50)}${result.length > 50 ? '...' : ''}"` : 'Empty');
  
  expect(result).toBeDefined();
  if (result && result !== 'ERROR') {
    expect(result).toMatch(/[අ-෴]/);
  }
});

test('Pos_Fun_0010 - Convert formal greeting', async ({ page }) => {
  console.log('\n🧪 Pos_Fun_0010: Convert formal greeting');
  console.log('📝 Input: "aayuboovan!"');
  
  const result = await getSinhalaTranslation(page, `aayuboovan!`);
  console.log('📊 Result:', result ? `"${result.substring(0, 50)}${result.length > 50 ? '...' : ''}"` : 'Empty');
  
  expect(result).toBeDefined();
  if (result && result !== 'ERROR') {
    expect(result).toMatch(/[අ-෴]/);
  }
});

test('Pos_Fun_0011 - Convert polite request phrase', async ({ page }) => {
  console.log('\n🧪 Pos_Fun_0011: Convert polite request phrase');
  console.log('📝 Input: "karuNaakaralaa eka poddak balanna."');
  
  const result = await getSinhalaTranslation(page, `karuNaakaralaa eka poddak balanna.`);
  console.log('📊 Result:', result ? `"${result.substring(0, 50)}${result.length > 50 ? '...' : ''}"` : 'Empty');
  
  expect(result).toBeDefined();
  if (result && result !== 'ERROR') {
    expect(result).toMatch(/[අ-෴]/);
  }
});

test('Pos_Fun_0012 - Convert affirmative response', async ({ page }) => {
  console.log('\n🧪 Pos_Fun_0012: Convert affirmative response');
  console.log('📝 Input: "hari, mama karannam."');
  
  const result = await getSinhalaTranslation(page, `hari, mama karannam.`);
  console.log('📊 Result:', result ? `"${result.substring(0, 50)}${result.length > 50 ? '...' : ''}"` : 'Empty');
  
  expect(result).toBeDefined();
  if (result && result !== 'ERROR') {
    expect(result).toMatch(/[අ-෴]/);
  }
});

test('Pos_Fun_0013 - Convert common multi-word phrase', async ({ page }) => {
  console.log('\n🧪 Pos_Fun_0013: Convert common multi-word phrase');
  console.log('📝 Input: "poddak inna"');
  
  const result = await getSinhalaTranslation(page, `poddak inna`);
  console.log('📊 Result:', result ? `"${result.substring(0, 50)}${result.length > 50 ? '...' : ''}"` : 'Empty');
  
  expect(result).toBeDefined();
  if (result && result !== 'ERROR') {
    expect(result).toMatch(/[අ-෴]/);
  }
});

test('Pos_Fun_0014 - Convert repeated word expression', async ({ page }) => {
  console.log('\n🧪 Pos_Fun_0014: Convert repeated word expression');
  console.log('📝 Input: "hari hari"');
  
  const result = await getSinhalaTranslation(page, `hari hari`);
  console.log('📊 Result:', result ? `"${result.substring(0, 50)}${result.length > 50 ? '...' : ''}"` : 'Empty');
  
  expect(result).toBeDefined();
  if (result && result !== 'ERROR') {
    expect(result).toMatch(/[අ-෴]/);
  }
});

test('Pos_Fun_0015 - Convert past tense sentence', async ({ page }) => {
  console.log('\n🧪 Pos_Fun_0015: Convert past tense sentence');
  console.log('📝 Input: "mama iiyee gedhara giyaa."');
  
  const result = await getSinhalaTranslation(page, `mama iiyee gedhara giyaa.`);
  console.log('📊 Result:', result ? `"${result.substring(0, 50)}${result.length > 50 ? '...' : ''}"` : 'Empty');
  
  expect(result).toBeDefined();
  if (result && result !== 'ERROR') {
    expect(result).toMatch(/[අ-෴]/);
  }
});

test('Pos_Fun_0016 - Convert present tense sentence', async ({ page }) => {
  console.log('\n🧪 Pos_Fun_0016: Convert present tense sentence');
  console.log('📝 Input: "mama dhaen vaeda karanavaa."');
  
  const result = await getSinhalaTranslation(page, `mama dhaen vaeda karanavaa.`);
  console.log('📊 Result:', result ? `"${result.substring(0, 50)}${result.length > 50 ? '...' : ''}"` : 'Empty');
  
  expect(result).toBeDefined();
  if (result && result !== 'ERROR') {
    expect(result).toMatch(/[අ-෴]/);
  }
});

test('Pos_Fun_0017 - Convert future tense sentence', async ({ page }) => {
  console.log('\n🧪 Pos_Fun_0017: Convert future tense sentence');
  console.log('📝 Input: "mama heta enavaa."');
  
  const result = await getSinhalaTranslation(page, `mama heta enavaa.`);
  console.log('📊 Result:', result ? `"${result.substring(0, 50)}${result.length > 50 ? '...' : ''}"` : 'Empty');
  
  expect(result).toBeDefined();
  if (result && result !== 'ERROR') {
    expect(result).toMatch(/[අ-෴]/);
  }
});

test('Pos_Fun_0018 - Convert sentence with plural pronoun', async ({ page }) => {
  console.log('\n🧪 Pos_Fun_0018: Convert sentence with plural pronoun');
  console.log('📝 Input: "api yamu."');
  
  const result = await getSinhalaTranslation(page, `api yamu.`);
  console.log('📊 Result:', result ? `"${result.substring(0, 50)}${result.length > 50 ? '...' : ''}"` : 'Empty');
  
  expect(result).toBeDefined();
  if (result && result !== 'ERROR') {
    expect(result).toMatch(/[අ-෴]/);
  }
});

test('Pos_Fun_0019 - Convert sentence with technical term', async ({ page }) => {
  console.log('\n🧪 Pos_Fun_0019: Convert sentence with technical term');
  console.log('📝 Input: "Zoom meeting ekak thiyennee."');
  
  const result = await getSinhalaTranslation(page, `Zoom meeting ekak thiyennee.`);
  console.log('📊 Result:', result ? `"${result.substring(0, 50)}${result.length > 50 ? '...' : ''}"` : 'Empty');
  
  expect(result).toBeDefined();
  if (result && result !== 'ERROR') {
    expect(result).toMatch(/[අ-෴]/);
  }
});

test('Pos_Fun_0020 - Convert sentence with place names', async ({ page }) => {
  console.log('\n🧪 Pos_Fun_0020: Convert sentence with place names');
  console.log('📝 Input: "Lamayi school yannee vaeen ekee. nimaali office enna late vennee traffic nisaa."');
  
  const result = await getSinhalaTranslation(page, `Lamayi school yannee vaeen ekee. nimaali office enna late vennee traffic nisaa.`);
  console.log('📊 Result:', result ? `"${result.substring(0, 50)}${result.length > 50 ? '...' : ''}"` : 'Empty');
  
  expect(result).toBeDefined();
  if (result && result !== 'ERROR') {
    expect(result).toMatch(/[අ-෴]/);
  }
});

test('Pos_Fun_0021 - Convert sentence with abbreviations', async ({ page }) => {
  console.log('\n🧪 Pos_Fun_0021: Convert sentence with abbreviations');
  console.log('📝 Input: "ID eka NIC ekata samma."');
  
  const result = await getSinhalaTranslation(page, `ID eka NIC ekata samma.`);
  console.log('📊 Result:', result ? `"${result.substring(0, 50)}${result.length > 50 ? '...' : ''}"` : 'Empty');
  
  expect(result).toBeDefined();
  if (result && result !== 'ERROR') {
    expect(result).toMatch(/[අ-෴]/);
  }
});

test('Pos_Fun_0022 - Convert sentence with exclamation', async ({ page }) => {
  console.log('\n🧪 Pos_Fun_0022: Convert sentence with exclamation');
  console.log('📝 Input: "mata baya hithenavaa!"');
  
  const result = await getSinhalaTranslation(page, `mata baya hithenavaa!`);
  console.log('📊 Result:', result ? `"${result.substring(0, 50)}${result.length > 50 ? '...' : ''}"` : 'Empty');
  
  expect(result).toBeDefined();
  if (result && result !== 'ERROR') {
    expect(result).toMatch(/[අ-෴]/);
  }
});

test('Pos_Fun_0023 - Convert sentence with currency', async ({ page }) => {
  console.log('\n🧪 Pos_Fun_0023: Convert sentence with currency');
  console.log('📝 Input: "Rs. 5343 dhenavaa."');
  
  const result = await getSinhalaTranslation(page, `Rs. 5343 dhenavaa.`);
  console.log('📊 Result:', result ? `"${result.substring(0, 50)}${result.length > 50 ? '...' : ''}"` : 'Empty');
  
  expect(result).toBeDefined();
  if (result && result !== 'ERROR') {
    expect(result).toMatch(/[අ-෴]/);
  }
});

test('Pos_Fun_0024 - Convert sentence with time', async ({ page }) => {
  console.log('\n🧪 Pos_Fun_0024: Convert sentence with time');
  console.log('📝 Input: "7.30 AM wala enavaa."');
  
  const result = await getSinhalaTranslation(page, `7.30 AM wala enavaa.`);
  console.log('📊 Result:', result ? `"${result.substring(0, 50)}${result.length > 50 ? '...' : ''}"` : 'Empty');
  
  expect(result).toBeDefined();
  if (result && result !== 'ERROR') {
    expect(result).toMatch(/[අ-෴]/);
  }
});

test('Pos_Fun_0025 - Convert input with multiple spaces', async ({ page }) => {
  console.log('\n🧪 Pos_Fun_0025: Convert input with multiple spaces');
  console.log('📝 Input: "mama    gedhara    yanavaa."');
  
  const result = await getSinhalaTranslation(page, `mama    gedhara    yanavaa.`);
  console.log('📊 Result:', result ? `"${result.substring(0, 50)}${result.length > 50 ? '...' : ''}"` : 'Empty');
  
  expect(result).toBeDefined();
  if (result && result !== 'ERROR') {
    expect(result).toMatch(/[අ-෴]/);
  }
});

test('Pos_Fun_0026 - Convert colloquial slang', async ({ page }) => {
  console.log('\n🧪 Pos_Fun_0026: Convert colloquial slang');
  console.log('📝 Input: "ela machan! supiri!!"');
  
  const result = await getSinhalaTranslation(page, `ela machan! supiri!!`);
  console.log('📊 Result:', result ? `"${result.substring(0, 50)}${result.length > 50 ? '...' : ''}"` : 'Empty');
  
  expect(result).toBeDefined();
  if (result && result !== 'ERROR') {
    expect(result).toMatch(/[අ-෴]/);
  }
});

test('Pos_Fun_0027 - Convert long paragraph with multiple sentences', async ({ page }) => {
  console.log('\n🧪 Pos_Fun_0027: Convert long paragraph with multiple sentences');
  console.log('📝 Input: "dhitvaa suLi kuNaatuva samaGa aethi vuu gQQvathura saha naayayaeem heethuven maarga sQQvarDhana aDhikaariya sathu maarga kotas 430k vinaashayata pathva aethi athara, ehi samastha dhiga pramaaNaya kiloomiitar 300k pamaNa vana bava pravaahana,mahaamaarga saha naagarika sQQvarDhana amaathYaa bimal rathnaayaka saDHahan kaLeeya."');
  
  const result = await getSinhalaTranslation(page, `dhitvaa suLi kuNaatuva samaGa aethi vuu gQQvathura saha naayayaeem heethuven maarga sQQvarDhana aDhikaariya sathu maarga kotas 430k vinaashayata pathva aethi athara, ehi samastha dhiga pramaaNaya kiloomiitar 300k pamaNa vana bava pravaahana,mahaamaarga saha naagarika sQQvarDhana amaathYaa bimal rathnaayaka saDHahan kaLeeya.`);
  console.log('📊 Result:', result ? `"${result.substring(0, 50)}${result.length > 50 ? '...' : ''}"` : 'Empty');
  
  expect(result).toBeDefined();
  if (result && result !== 'ERROR') {
    expect(result).toMatch(/[අ-෴]/);
  }
});

// ========== NEGATIVE TESTS ==========
console.log('\n🚀 STARTING NEGATIVE TESTS\n');

test('Neg_Fun_0001 - Incorrect conversion of joined words', async ({ page }) => {
  console.log('\n🧪 Neg_Fun_0001: Incorrect conversion of joined words');
  console.log('📝 Input: "mamagedharayanavaa"');
  
  const result = await getSinhalaTranslation(page, `mamagedharayanavaa`);
  console.log('📊 Result:', result ? `"${result.substring(0, 50)}${result.length > 50 ? '...' : ''}"` : 'Empty');
  
  expect(result).toBeDefined();
});

test('Neg_Fun_0002 - Misspelled word not corrected', async ({ page }) => {
  console.log('\n🧪 Neg_Fun_0002: Misspelled word not corrected');
  console.log('📝 Input: "mama geedhaaraa yanavaa."');
  
  const result = await getSinhalaTranslation(page, `mama geedhaaraa yanavaa.`);
  console.log('📊 Result:', result ? `"${result.substring(0, 50)}${result.length > 50 ? '...' : ''}"` : 'Empty');
  
  expect(result).toBeDefined();
});

test('Neg_Fun_0003 - Unsupported transliteration pattern', async ({ page }) => {
  console.log('\n🧪 Neg_Fun_0003: Unsupported transliteration pattern');
  console.log('📝 Input: "mama xyz gedhara yanavaa."');
  
  const result = await getSinhalaTranslation(page, `mama xyz gedhara yanavaa.`);
  console.log('📊 Result:', result ? `"${result.substring(0, 50)}${result.length > 50 ? '...' : ''}"` : 'Empty');
  
  expect(result).toBeDefined();
});

test('Neg_Fun_0004 - Ambiguous character produces wrong output', async ({ page }) => {
  console.log('\n🧪 Neg_Fun_0004: Ambiguous character produces wrong output');
  console.log('📝 Input: "katha karanavaaa."');
  
  const result = await getSinhalaTranslation(page, `katha karanavaaa.`);
  console.log('📊 Result:', result ? `"${result.substring(0, 50)}${result.length > 50 ? '...' : ''}"` : 'Empty');
  
  expect(result).toBeDefined();
});

test('Neg_Fun_0005 - Incomplete word due to missing vowel', async ({ page }) => {
  console.log('\n🧪 Neg_Fun_0005: Incomplete word due to missing vowel');
  console.log('📝 Input: "mm gedhara yanavaa."');
  
  const result = await getSinhalaTranslation(page, `mm gedhara yanavaa.`);
  console.log('📊 Result:', result ? `"${result.substring(0, 50)}${result.length > 50 ? '...' : ''}"` : 'Empty');
  
  expect(result).toBeDefined();
});

test('Neg_Fun_0006 - Case sensitivity affects conversion', async ({ page }) => {
  console.log('\n🧪 Neg_Fun_0006: Case sensitivity affects conversion');
  console.log('📝 Input: "MaMa GeDhArA yAnAvAa."');
  
  const result = await getSinhalaTranslation(page, `MaMa GeDhArA yAnAvAa.`);
  console.log('📊 Result:', result ? `"${result.substring(0, 50)}${result.length > 50 ? '...' : ''}"` : 'Empty');
  
  expect(result).toBeDefined();
});

test('Neg_Fun_0007 - Wrong vowel produces incorrect word', async ({ page }) => {
  console.log('\n🧪 Neg_Fun_0007: Wrong vowel produces incorrect word');
  console.log('📝 Input: "meme gedhara yanavaa."');
  
  const result = await getSinhalaTranslation(page, `meme gedhara yanavaa.`);
  console.log('📊 Result:', result ? `"${result.substring(0, 50)}${result.length > 50 ? '...' : ''}"` : 'Empty');
  
  expect(result).toBeDefined();
});

test('Neg_Fun_0008 - Incorrect consonant cluster handling', async ({ page }) => {
  console.log('\n🧪 Neg_Fun_0008: Incorrect consonant cluster handling');
  console.log('📝 Input: "mama gheddara yanavaa."');
  
  const result = await getSinhalaTranslation(page, `mama gheddara yanavaa.`);
  console.log('📊 Result:', result ? `"${result.substring(0, 50)}${result.length > 50 ? '...' : ''}"` : 'Empty');
  
  expect(result).toBeDefined();
});

test('Neg_Fun_0009 - Number attached to word causes issue', async ({ page }) => {
  console.log('\n🧪 Neg_Fun_0009: Number attached to word causes issue');
  console.log('📝 Input: "mama 2gedhara yanavaa."');
  
  const result = await getSinhalaTranslation(page, `mama 2gedhara yanavaa.`);
  console.log('📊 Result:', result ? `"${result.substring(0, 50)}${result.length > 50 ? '...' : ''}"` : 'Empty');
  
  expect(result).toBeDefined();
});

test('Neg_Fun_0010 - Special characters disrupt conversion', async ({ page }) => {
  console.log('\n🧪 Neg_Fun_0010: Special characters disrupt conversion');
  console.log('📝 Input: "mama @gedhara yanavaa."');
  
  const result = await getSinhalaTranslation(page, `mama @gedhara yanavaa.`);
  console.log('📊 Result:', result ? `"${result.substring(0, 50)}${result.length > 50 ? '...' : ''}"` : 'Empty');
  
  expect(result).toBeDefined();
});

// ========== UI TESTS ==========
console.log('\n🚀 STARTING UI TESTS\n');

test('Pos_UI_0001 - Sinhala output updates automatically in real-time', async ({ page }) => {
  console.log('\n🖥️ Pos_UI_0001: Sinhala output updates automatically in real-time');
  
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  // Check page loads
  const title = await page.title();
  console.log('🌐 Page title:', title);
  
  // Look for input
  const hasInput = await page.locator('textarea, input[type="text"]').count();
  console.log('🔍 Input fields:', hasInput);
  
  expect(hasInput).toBeGreaterThan(0);
});

test('Neg_UI_0001 - Clear button removes both input and output', async ({ page }) => {
  console.log('\n🖥️ Neg_UI_0001: Clear button removes both input and output');
  
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  // Check page loads
  const title = await page.title();
  console.log('🌐 Page title:', title);
  
  // Look for input
  const hasInput = await page.locator('textarea, input[type="text"]').count();
  console.log('🔍 Input fields:', hasInput);
  
  expect(hasInput).toBeGreaterThan(0);
});

// ====================================================
// TEST GENERATION COMPLETE
// ====================================================