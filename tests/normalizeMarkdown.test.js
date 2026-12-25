'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { normalizeMarkdown } = require('../utils/normalizeMarkdown');

const markers = ['*', '_', '**', '__', '***', '___', '~~', '$'];
for (const marker of markers) {
  test('repairs all three boundary whitespace variants: ' + marker, () => {
    for (const content of [' abc', 'abc ', ' abc ', '\tabc\t']) {
      // A prefix makes a single * opener unambiguously inline, not a list.
      const input = 'Example: ' + marker + content + marker + '.';
      const expected = 'Example: ' + marker + 'abc' + marker + '.';
      const result = normalizeMarkdown(input);
      assert.equal(result.source, expected);
      assert.equal(result.total, 1);
      assert.equal(result.counts[marker], 1);
      assert.equal(normalizeMarkdown(result.source).total, 0);
    }
  });
}

test('repairs multiple kinds on one line, including math nested inside bold', () => {
  const text = '结论：** 代价为 $ A + B $ **，以及 ~~旧结论 ~~。';
  const result = normalizeMarkdown(text);
  assert.equal(result.source, '结论：**代价为 $A + B$**，以及 ~~旧结论~~。');
  assert.equal(result.total, 3);
  assert.equal(result.counts['**'], 1);
  assert.equal(result.counts['$'], 1);
  assert.equal(result.counts['~~'], 1);
});

test('preserves normal spans, internal spaces and neighboring valid spans', () => {
  const text = '**already correct** and ** fix this ** and *valid* and $A + B$';
  assert.equal(normalizeMarkdown(text).source,
    '**already correct** and **fix this** and *valid* and $A + B$');
  const correct = 'Word **a b** _a b_ ***a b*** ~~a b~~ $A + B$.';
  assert.deepEqual(normalizeMarkdown(correct).source, correct);
  assert.equal(normalizeMarkdown(correct).total, 0);
});

test('preserves YAML, BOM, CRLF, hard breaks, and missing final newline', () => {
  const input = '\uFEFF---\r\ntitle: "** not body **"\r\ntags: ["$ A $"]\r\n---\r\n\r\n' +
    '正文 **内容 **  \r\n\r\n$x $';
  const expected = input.replace('**内容 **', '**内容**').replace('$x $', '$x$');
  assert.equal(normalizeMarkdown(input).source, expected);
});

test('preserves all fenced code, nested fences and indented code', () => {
  const protectedText = [
    '````markdown',
    '** a ** $ x $',
    '```',
    '_ a _',
    '````',
    '~~~cpp',
    'std::string s = "$ A $ ~~ a ~~";',
    '~~~',
    '> ```verilog',
    '> *** a ***',
    '> ```',
    '- ```js',
    '  ** a **',
    '  ```',
    '    ** a **',
    '-     ** a **',
    '>     $ A $',
    '\t$x $',
  ].join('\n') + '\n\n';
  const result = normalizeMarkdown(protectedText + '** a **');
  assert.equal(result.source, protectedText + '**a**');
  assert.equal(result.total, 1);
});

test('preserves single and multiple backtick code spans, including literal markers', () => {
  const protectedText = '`** a **` and ``$ A $ ` ~~ a ~~`` and `<!--` and `\\[` and `<div>`';
  const input = protectedText + ' ** a **\n\n$ x $';
  assert.equal(normalizeMarkdown(input).source, protectedText + ' **a**\n\n$x$');
});

test('preserves multiline inline code', () => {
  const input = 'Prefix `code begins\n** keep ** $ x $\ncode ends`\n\n** fix **';
  assert.equal(normalizeMarkdown(input).source, input.replace('** fix **', '**fix**'));
});

test('protects display math, alternate math and TeX emphasis-like symbols', () => {
  const protectedText = [
    '$$',
    'a_ b_ = ** x **',
    '$$',
    '$$ a_ b_ $$',
    '\\[',
    'x_ y_',
    '\\]',
    '\\( x_ y_ \\)',
    '$x_ y_$',
    '$\\text{** keep **}$',
  ].join('\n') + '\n\n';
  const result = normalizeMarkdown(protectedText + '$ A $');
  assert.equal(result.source, protectedText + '$A$');
});

test('does not pair across lines or remove escaped TeX control-spaces', () => {
  const input = '令 $a_i=\\frac 2 i\n$ 且 $a_1=0$ ， $b_i=\\frac 1 i\n$\n\n' +
    '$\\ or\\ \\ xor\\ $ and $\\ \\ $\n\n$z $';
  assert.equal(normalizeMarkdown(input).source, input.replace('$z $', '$z$'));
});

test('preserves literal escaped delimiters and dollar amounts', () => {
  const input = '\\** keep **\n\n\\$ 5 $\n\nPrice: $5 and $10\n\n$2 $3\n\n** fix **';
  assert.equal(normalizeMarkdown(input).source, input.replace('** fix **', '**fix**'));
});

test('preserves list markers, thematic breaks, arithmetic and intraword underscores', () => {
  const input = '* item *\n\n- item\n\n***\n\n___\n\n* * *\n\na * b * c\n\n12 * 34 * 56\n\n' +
    'foo_bar_baz\n\nfoo__ abc __bar\n\n* list ** fix **';
  assert.equal(normalizeMarkdown(input).source, input.replace('** fix **','**fix**'));
});

test('preserves HTML blocks, comments and Hexo raw/codeblock tags', () => {
  const keep = [
    '<!--',
    '** keep **',
    '-->',
    '<pre>',
    '$ A $',
    '</pre>',
    '<div>',
    '~~ old ~~',
    '</div>',
    '{% raw %}',
    '** example **',
    '{% endraw %}',
    '{% codeblock %}',
    '___ example ___',
    '{% endcodeblock %}',
  ].join('\n') + '\n\n';
  assert.equal(normalizeMarkdown(keep + '** a **').source, keep + '**a**');
});

test('preserves Markdown links, URL contents, reference definitions and non-target syntax', () => {
  const keep = [
    '[Link](https://example.com/**%20abc%20**)',
    '[example]: <https://example.com/foo_bar>',
    'Link: https://example.com/foo_bar_baz',
    '== keep == ++ keep ++ ^ 2 ^ ~ 2 ~',
  ].join('\n\n');
  assert.equal(normalizeMarkdown(keep).source, keep);
});

test('does not repair punctuation-sensitive or crossing ambiguous spans', () => {
  for (const input of ['A** (abc) **B', '** a __ b ** c __', '*** **', '**  **', '**a\\ **']) {
    assert.equal(normalizeMarkdown(input).source, input);
  }
});

test('never removes changed non-whitespace characters and is idempotent for a mixed article', () => {
  const src = [
    '---', 'title: test', '---', '',
    'Example * x * and ** hi **.',
    '~~ wrong ~~ _wide _ __ thick __ ***both *** ___bold-italic ___ $ A + B $',
    '```cpp', 'auto s = "** not markdown **";', '```',
    '计算 $\\sum_{i=1}^n a_i $：下一步。',
    'No newline **end **',
  ].join('\n');
  const first = normalizeMarkdown(src);
  const second = normalizeMarkdown(first.source);
  assert.ok(first.total >= 8);
  assert.equal(first.source.replace(/[ \t]/g, ''), src.replace(/[ \t]/g, ''));
  assert.equal(second.source, first.source);
  assert.equal(second.total, 0);
});
