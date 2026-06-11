import { Question } from '../types';

/**
 * Parses a line of CSV text respecting double quotes and escaped quotes.
 */
export function parseCSVLine(line: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;
  
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      // Check for escaped double quote (e.g. "")
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++; // skip next quote
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  result.push(current.trim());
  return result;
}

/**
 * Standardizes a column header to find matches
 */
function normalizeHeader(h: string): string {
  return h.toLowerCase().replace(/[^a-z0-9]/g, '');
}

/**
 * Parses a complete CSV text into an array of validated Question objects.
 * Returns parsed questions list and any diagnostic errors.
 */
export function parseQuizCSV(csvText: string): {
  questions: Question[];
  errors: string[];
} {
  const lines = csvText.split(/\r?\n/).filter(line => line.trim().length > 0);
  if (lines.length < 2) {
    return { questions: [], errors: ['CSV must contain at least a header row and one data row.'] };
  }

  const headers = parseCSVLine(lines[0]);
  const normalizedHeaders = headers.map(normalizeHeader);

  // Find column indices
  let subjectIdx = -1;
  let questionIdx = -1;
  const optionIndices: number[] = [-1, -1, -1, -1];
  let correctIdx = -1;
  let explanationIdx = -1;

  for (let i = 0; i < normalizedHeaders.length; i++) {
    const h = normalizedHeaders[i];
    if (h.includes('subject')) {
      subjectIdx = i;
    } else if (h.includes('question') && !h.includes('option')) {
      questionIdx = i;
    } else if (h === 'optiona' || h === 'option1' || h === 'a' || h === '1' || h === 'opt1' || h === 'opta') {
      optionIndices[0] = i;
    } else if (h === 'optionb' || h === 'option2' || h === 'b' || h === '2' || h === 'opt2' || h === 'optb') {
      optionIndices[1] = i;
    } else if (h === 'optionc' || h === 'option3' || h === 'c' || h === '3' || h === 'opt3' || h === 'optc') {
      optionIndices[2] = i;
    } else if (h === 'optiond' || h === 'option4' || h === 'd' || h === '4' || h === 'opt4' || h === 'optd') {
      optionIndices[3] = i;
    } else if (h.includes('correct') || h === 'answer' || h === 'key' || h === 'ans') {
      correctIdx = i;
    } else if (h.includes('explanation') || h.includes('explain') || h === 'exp') {
      explanationIdx = i;
    }
  }

  // Backup mapping if perfect header matches failed
  if (optionIndices[0] === -1 || optionIndices[1] === -1 || optionIndices[2] === -1 || optionIndices[3] === -1) {
    // Try scanning for a standard layout: [Subject, Question, Opt1, Opt2, Opt3, Opt4, Correct, Explanation]
    if (headers.length >= 7) {
      subjectIdx = 0;
      questionIdx = 1;
      optionIndices[0] = 2;
      optionIndices[1] = 3;
      optionIndices[2] = 4;
      optionIndices[3] = 5;
      correctIdx = 6;
      explanationIdx = headers.length > 7 ? 7 : -1;
    }
  }

  const errors: string[] = [];
  const questions: Question[] = [];

  // Validation checks
  if (subjectIdx === -1) errors.push('Could not detect "Subject" column.');
  if (questionIdx === -1) errors.push('Could not detect "Question" column.');
  if (optionIndices.some(idx => idx === -1)) errors.push('Could not find all 4 option columns (A, B, C, D / Option 1, 2, 3, 4).');
  if (correctIdx === -1) errors.push('Could not detect "Correct Answer" column.');

  if (errors.length > 0) {
    return { questions: [], errors };
  }

  for (let rowIndex = 1; rowIndex < lines.length; rowIndex++) {
    const line = lines[rowIndex];
    const columns = parseCSVLine(line);
    
    // Skip empty lines of data
    if (columns.length === 1 && columns[0] === '') continue;

    if (columns.length <= Math.max(subjectIdx, questionIdx, ...optionIndices, correctIdx)) {
      errors.push(`Row ${rowIndex + 1}: Insufficient column count (expected at least ${Math.max(subjectIdx, questionIdx, ...optionIndices, correctIdx) + 1} columns).`);
      continue;
    }

    const subject = columns[subjectIdx].trim();
    const questionText = columns[questionIdx].trim();
    const options = [
      columns[optionIndices[0]].trim(),
      columns[optionIndices[1]].trim(),
      columns[optionIndices[2]].trim(),
      columns[optionIndices[3]].trim(),
    ];
    const rawCorrect = columns[correctIdx].trim();
    const explanation = explanationIdx !== -1 && columns[explanationIdx] ? columns[explanationIdx].trim() : '';

    if (!subject) {
      errors.push(`Row ${rowIndex + 1}: Missing Subject name.`);
      continue;
    }
    if (!questionText) {
      errors.push(`Row ${rowIndex + 1}: Missing Question text.`);
      continue;
    }
    if (options.some(opt => !opt)) {
      errors.push(`Row ${rowIndex + 1}: One or more options are blank.`);
      continue;
    }

    // Determine correct answer index (0-3)
    let correctAnswerIndex = -1;
    const normCorrect = rawCorrect.toUpperCase();

    if (normCorrect === 'A' || normCorrect === '1' || normCorrect === 'OPTION A' || normCorrect === 'OPTION 1') {
      correctAnswerIndex = 0;
    } else if (normCorrect === 'B' || normCorrect === '2' || normCorrect === 'OPTION B' || normCorrect === 'OPTION 2') {
      correctAnswerIndex = 1;
    } else if (normCorrect === 'C' || normCorrect === '3' || normCorrect === 'OPTION C' || normCorrect === 'OPTION 3') {
      correctAnswerIndex = 2;
    } else if (normCorrect === 'D' || normCorrect === '4' || normCorrect === 'OPTION D' || normCorrect === 'OPTION 4') {
      correctAnswerIndex = 3;
    } else {
      // Try exact string match against the 4 options
      const lowerRawCorrect = rawCorrect.toLowerCase();
      correctAnswerIndex = options.findIndex(opt => opt.toLowerCase() === lowerRawCorrect);
      
      if (correctAnswerIndex === -1) {
        // Fallback: If it's a number like 0, parse it
        const parsedNum = parseInt(rawCorrect, 10);
        if (!isNaN(parsedNum) && parsedNum >= 1 && parsedNum <= 4) {
          correctAnswerIndex = parsedNum - 1;
        } else if (!isNaN(parsedNum) && parsedNum >= 0 && parsedNum <= 3) {
          correctAnswerIndex = parsedNum;
        } else {
          errors.push(`Row ${rowIndex + 1}: Invalid Correct Answer "${rawCorrect}". Must match one of the optionsexactly, or be A, B, C, D, or 1, 2, 3, 4.`);
          continue;
        }
      }
    }

    questions.push({
      id: `csv-${rowIndex}-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      subject,
      questionText,
      options,
      correctAnswerIndex,
      explanation,
    });
  }

  return { questions, errors };
}

/**
 * Generates a polished 50-question template string for the user to download.
 * Pre-populates it with clear headers and representative sample templates.
 */
export function generateCSVTemplate(): string {
  return `Subject,Question,Option A,Option B,Option C,Option D,Correct Answer,Explanation
Science & Tech,"Which heavy element forms at the core of massive stars before a supernova collapse?",Silicon,Iron,Helium,Nickel,B,"Iron absorbs energy rather than releasing it, leading to a core collapse."
Science & Tech,"What subatomic packet of optical radiation is the gauge boson of electromagnetism?",Gluon,Photon,W Boson,Higgs,B,"Photons are the carrier particles for electromagnetic radiation."
Global History & Geog,"Which empire initially constructed the Colosseum amphitheatre inside ancient Rome?",Byzantines,Greeks,Romans,Egyptians,C,"The Colosseum was built by the Flavian dynasty of Roman emperors."
Sports & Games,"What is the highest possible score a player can achieve in a single game of ten-pin bowling?",100,150,300,500,C,"Throwing 12 consecutive strikes results in exactly 300 points."
Aptitude & Logic,"If water is called Ice, Ice is called Wind, and Wind is called Rain, what is used to freeze items?",Water,Ice,Wind,Rain,C,"Freezing is done with Ice, which is called 'Wind' in this code."
`;
}
