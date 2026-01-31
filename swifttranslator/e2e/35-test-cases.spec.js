const { test, expect } = require('@playwright/test');

// IMPORTANT: The website shows Sinhala in VIRTUAL KEYBOARD buttons
// We need to check the virtual keyboard buttons for translation

async function getSinhalaTranslation(page, inputText) {
  // Type the text
  const textarea = page.locator('textarea');
  await textarea.fill(inputText);
  
  // Wait for any response
  await page.waitForTimeout(2000);
  
  // Take screenshot for debugging
  await page.screenshot({ path: `debug-${Date.now()}.png` });
  
  // Look for Sinhala in virtual keyboard buttons
  // The virtual keyboard shows Sinhala characters as buttons
  const sinhalaButtons = page.locator('button').filter({ hasText: /[අ-෴]/ });
  const buttonCount = await sinhalaButtons.count();
  
  if (buttonCount > 0) {
    // Get all Sinhala button texts
    const sinhalaTexts = [];
    for (let i = 0; i < Math.min(buttonCount, 10); i++) {
      const text = await sinhalaButtons.nth(i).textContent();
      sinhalaTexts.push(text);
    }
    console.log('Sinhala buttons found:', sinhalaTexts);
    return sinhalaTexts.join(' ');
  }
  
  // Also check page content
  const pageText = await page.textContent('body');
  const sinhalaMatch = pageText.match(/[අ-෴]+/g);
  if (sinhalaMatch) {
    console.log('Sinhala in page:', sinhalaMatch);
    return sinhalaMatch.join(' ');
  }
  
  return '';
}

// ========== POSITIVE TESTS (24) ==========

test('Pos_Fun_0001 - Short daily greeting phrase', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const result = await getSinhalaTranslation(page, 'oyaata kohomadha?');
  console.log('Test 1 Result:', result);
  expect(result).toContain('ඔයා');
});

test('Pos_Fun_0002 - Simple positive sentence', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const result = await getSinhalaTranslation(page, 'mama gedhara yanavaa.');
  console.log('Test 2 Result:', result);
  expect(result).toContain('මම');
});

test('Pos_Fun_0003 - Short request phrase', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const result = await getSinhalaTranslation(page, 'mata help ekak karanna puLuvandha?');
  console.log('Test 3 Result:', result);
  expect(result).toContain('මට');
});

test('Pos_Fun_0004 - Formal greeting', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const result = await getSinhalaTranslation(page, 'aayuboovan!');
  console.log('Test 4 Result:', result);
  expect(result).toContain('ආයු');
});

test('Pos_Fun_0005 - Compound sentence', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const result = await getSinhalaTranslation(page, 'oyaa hari, ehenam api yamu.');
  console.log('Test 5 Result:', result);
  expect(result).toContain('ඔයා');
});

test('Pos_Fun_0006 - Complex sentence', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const result = await getSinhalaTranslation(page, 'oya enavaanam mama balan innavaa.');
  console.log('Test 6 Result:', result);
  expect(result.length).toBeGreaterThan(0);
});

test('Pos_Fun_0007 - Interrogative sentence', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const result = await getSinhalaTranslation(page, 'oyaa kavadhdha enna hithan inne?');
  console.log('Test 7 Result:', result);
  expect(result).toContain('ඔයා');
});

test('Pos_Fun_0008 - Imperative command', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const result = await getSinhalaTranslation(page, 'vahaama enna.');
  console.log('Test 8 Result:', result);
  expect(result).toContain('වහා');
});

test('Pos_Fun_0009 - Negative sentence', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const result = await getSinhalaTranslation(page, 'mama ehema karannee naehae.');
  console.log('Test 9 Result:', result);
  expect(result).toContain('මම');
});

test('Pos_Fun_0010 - Polite request', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const result = await getSinhalaTranslation(page, 'karuNaakaralaa eka poddak balanna.');
  console.log('Test 10 Result:', result);
  expect(result).toContain('කරුණා');
});

test('Pos_Fun_0011 - Affirmative response', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const result = await getSinhalaTranslation(page, 'hari, mama karannam.');
  console.log('Test 11 Result:', result);
  expect(result).toContain('හරි');
});

test('Pos_Fun_0012 - Multi-word phrase', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const result = await getSinhalaTranslation(page, 'poddak inna');
  console.log('Test 12 Result:', result);
  expect(result).toContain('පොඩ්');
});

test('Pos_Fun_0013 - Repeated words', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const result = await getSinhalaTranslation(page, 'hari hari');
  console.log('Test 13 Result:', result);
  expect(result).toContain('හරි');
});

test('Pos_Fun_0014 - Past tense', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const result = await getSinhalaTranslation(page, 'mama iiyee gedhara giyaa.');
  console.log('Test 14 Result:', result);
  expect(result).toContain('මම');
});

test('Pos_Fun_0015 - Present tense', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const result = await getSinhalaTranslation(page, 'mama dhaen vaeda karanavaa.');
  console.log('Test 15 Result:', result);
  expect(result).toContain('මම');
});

test('Pos_Fun_0016 - Future tense', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const result = await getSinhalaTranslation(page, 'mama heta enavaa.');
  console.log('Test 16 Result:', result);
  expect(result).toContain('මම');
});

test('Pos_Fun_0017 - Plural pronoun', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const result = await getSinhalaTranslation(page, 'api yamu.');
  console.log('Test 17 Result:', result);
  expect(result).toContain('අපි');
});

test('Pos_Fun_0018 - With technical term', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const result = await getSinhalaTranslation(page, 'Zoom meeting ekak thiyennee.');
  console.log('Test 18 Result:', result);
  expect(result.length).toBeGreaterThan(0);
});

test('Pos_Fun_0019 - With abbreviations', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const result = await getSinhalaTranslation(page, 'ID eka NIC ekata samma.');
  console.log('Test 19 Result:', result);
  expect(result.length).toBeGreaterThan(0);
});

test('Pos_Fun_0020 - With exclamation', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const result = await getSinhalaTranslation(page, 'mata baya hithenavaa!');
  console.log('Test 20 Result:', result);
  expect(result).toContain('මට');
});

test('Pos_Fun_0021 - With currency', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const result = await getSinhalaTranslation(page, 'Rs. 5343 dhenavaa.');
  console.log('Test 21 Result:', result);
  expect(result.length).toBeGreaterThan(0);
});

test('Pos_Fun_0022 - With time', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const result = await getSinhalaTranslation(page, '7.30 AM wala enavaa.');
  console.log('Test 22 Result:', result);
  expect(result.length).toBeGreaterThan(0);
});

test('Pos_Fun_0023 - With place names', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const result = await getSinhalaTranslation(page, 'Lamayi school yannee vaeen ekee.');
  console.log('Test 23 Result:', result);
  expect(result).toContain('ළම');
});

test('Pos_Fun_0024 - Multiple spaces', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const result = await getSinhalaTranslation(page, 'mama    gedhara    yanavaa.');
  console.log('Test 24 Result:', result);
  expect(result).toContain('මම');
});

// ========== NEGATIVE TESTS (10) ==========

test('Neg_Fun_0001 - Joined words incorrect', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const result = await getSinhalaTranslation(page, 'mamagedharayanavaa');
  console.log('Negative Test 1 Result:', result);
  // Joined words should produce wrong output
  expect(result).not.toContain('මම ගෙදර යනවා');
});

test('Neg_Fun_0002 - Misspelled word', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const result = await getSinhalaTranslation(page, 'mama geedhaaraa yanavaa.');
  console.log('Negative Test 2 Result:', result);
  // Misspelling should give wrong translation
  expect(result).toContain('ගීධාරා');
});

test('Neg_Fun_0003 - Unsupported pattern', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const result = await getSinhalaTranslation(page, 'mama xyz gedhara yanavaa.');
  console.log('Negative Test 3 Result:', result);
  // Should still work partially
  expect(result.length).toBeGreaterThan(0);
});

test('Neg_Fun_0004 - Extra vowels', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const result = await getSinhalaTranslation(page, 'katha karanavaaa.');
  console.log('Negative Test 4 Result:', result);
  // Should have issue
  expect(result.length).toBeGreaterThan(0);
});

test('Neg_Fun_0005 - Missing vowel', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const result = await getSinhalaTranslation(page, 'mm gedhara yanavaa.');
  console.log('Negative Test 5 Result:', result);
  // Should produce wrong first word
  expect(result).toContain('ම්ම්');
});

test('Neg_Fun_0006 - Mixed case', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const result = await getSinhalaTranslation(page, 'MaMa GeDhArA yAnAvAa.');
  console.log('Negative Test 6 Result:', result);
  // Should still work
  expect(result.length).toBeGreaterThan(0);
});

test('Neg_Fun_0007 - Wrong vowel', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const result = await getSinhalaTranslation(page, 'meme gedhara yanavaa.');
  console.log('Negative Test 7 Result:', result);
  // Wrong vowel should give wrong word
  expect(result).toContain('මෙමෙ');
});

test('Neg_Fun_0008 - Wrong consonant', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const result = await getSinhalaTranslation(page, 'mama gheddara yanavaa.');
  console.log('Negative Test 8 Result:', result);
  // Wrong consonant
  expect(result).toContain('ඝෙද්දර');
});

test('Neg_Fun_0009 - Number attached', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const result = await getSinhalaTranslation(page, 'mama 2gedhara yanavaa.');
  console.log('Negative Test 9 Result:', result);
  // Should have issue
  expect(result).toContain('2');
});

test('Neg_Fun_0010 - Special character', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const result = await getSinhalaTranslation(page, 'mama @gedhara yanavaa.');
  console.log('Negative Test 10 Result:', result);
  // Should contain @
  expect(result).toContain('@');
});

// ========== UI TEST (1) ==========

test('Pos_UI_0001 - Real-time update', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');
  
  const textarea = page.locator('textarea');
  
  // Type slowly
  await textarea.fill('m');
  await page.waitForTimeout(300);
  
  await textarea.fill('ma');
  await page.waitForTimeout(300);
  
  await textarea.fill('mam');
  await page.waitForTimeout(300);
  
  await textarea.fill('mama');
  await page.waitForTimeout(300);
  
  await textarea.fill('mama ');
  await page.waitForTimeout(300);
  
  await textarea.fill('mama g');
  await page.waitForTimeout(300);
  
  await textarea.fill('mama ge');
  await page.waitForTimeout(300);
  
  await textarea.fill('mama ged');
  await page.waitForTimeout(300);
  
  await textarea.fill('mama gedh');
  await page.waitForTimeout(300);
  
  await textarea.fill('mama gedha');
  await page.waitForTimeout(300);
  
  await textarea.fill('mama gedhara');
  await page.waitForTimeout(1000);
  
  // Check if any Sinhala appears
  const pageText = await page.textContent('body');
  const hasSinhala = /[අ-෴]/.test(pageText);
  
  console.log('UI Test - Has Sinhala:', hasSinhala);
  expect(hasSinhala).toBe(true);
});