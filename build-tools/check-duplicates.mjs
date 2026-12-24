import { parseSource, sourceFiles, tokensOf, tokenText } from './sourceFiles.mjs';

// Catch substantial copies without flagging short shared patterns such as hook setup.
const MIN_TOKENS = 150;
// Index just the prefix to keep memory bounded, then compare the entire block.
const PREFIX_TOKENS = 16;
const blocks = new Map();

const matches = (current, start, previous) => {
  if (current === previous.source && start - previous.start < MIN_TOKENS) {
    return false;
  }

  for (let offset = PREFIX_TOKENS; offset < MIN_TOKENS; offset++) {
    if (current.text[start + offset] !== previous.source.text[previous.start + offset]) {
      return false;
    }
  }

  return true;
};

const check = (file) => {
  const tree = parseSource(file);
  const tokens = tokensOf(tree);
  const source = {
    file,
    text: tokens.map(tokenText),
    lines: tokens.map((token) => tree.getLineAndCharacterOfPosition(token.getStart()).line + 1),
  };
  let inDuplicate = false;

  for (let start = 0; start + MIN_TOKENS <= tokens.length; start++) {
    const key = JSON.stringify(source.text.slice(start, start + PREFIX_TOKENS));
    const candidates = blocks.get(key) ?? [];
    const match = candidates.find((previous) => matches(source, start, previous));

    if (!match) {
      inDuplicate = false;
      candidates.push({ source, start });
      blocks.set(key, candidates);
      continue;
    }

    // A longer match produces overlapping windows. Report only its first one.
    if (inDuplicate) {
      continue;
    }

    inDuplicate = true;
    console.error(
      `${file}:${source.lines[start]} duplicates at least ${MIN_TOKENS} tokens from ` +
        `${match.source.file}:${match.source.lines[match.start]}.`
    );
    process.exitCode = 1;
  }
};

const files = [...sourceFiles('src'), ...sourceFiles('api')];
files.forEach(check);
process.stdout.write(`Checked ${files.length} files for duplicate code.\n`);
