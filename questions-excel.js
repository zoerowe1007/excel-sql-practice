/* Excel questions 1-36.
   Each question has: n, section, q (question), a (model answer / explanation),
   pts (key points the grader looks for; each has a label and one or more regexes),
   max (optional: number of key points needed for full credit). */
var QUESTIONS = (typeof QUESTIONS !== 'undefined') ? QUESTIONS : [];
function p(label) { return { t: label, re: Array.prototype.slice.call(arguments, 1) }; }
function Q(n, section, q, a, pts, max) { QUESTIONS.push({ n: n, section: section, q: q, a: a, pts: pts, max: max || pts.length }); }

Q(1, 'Excel',
  'A CSV file holds the county code 05007. Excel shows 5007 after the file is opened with a double-click. What happened, and how is the column imported so that the code keeps its zero?',
  'Excel guessed that the column was numbers and converted the value to the number 5007, which drops the leading zero. To keep it, do not double-click the file. Import it with Data > From Text/CSV (or the Text Import Wizard / Power Query) and set the column\'s data type to Text so the code is stored as the text "05007".',
  [
    p('Excel guessed the column was a number and converted it (dropping the leading zero)', /(convert|treat|interpret|read|guess|stored|store|turn|chang|becom|became|format|assum|auto).{0,45}(number|numeric|integer)|(number|numeric|integer).{0,40}(drop|zero|lead)|\bgeneral\b/),
    p('Import the file (Data > From Text/CSV, import wizard, or Power Query) instead of double-clicking', /(from text|text\/csv|import|wizard|power query|get data|get & transform|data tab|data >)/),
    p('Set the column\'s data type to Text so the zero is kept', /(as text|to text|text (type|format|column|data)|data type.{0,20}text|type.{0,20}text|format.{0,20}text|text.{0,20}(type|format))/)
  ]);

Q(2, 'Excel',
  'In a source file, a blank rate means that no rate was reported, and Exempt means that the lender did not have to report one. What information is lost when the import turns both into blank cells?',
  'The two values have different meanings: a blank means a rate is missing (it may be a data gap), while Exempt means the lender was not required to report one. If both become blank cells, you can no longer tell them apart. You cannot count or treat exempt rows separately from truly missing rates, and you may misread an exempt lender as a reporting problem.',
  [
    p('The two cases become indistinguishable (you can no longer tell them apart)', /(can.?t|cannot|not able|unable|no longer|impossible|lost|lose|loses).{0,70}(tell|distinguish|differentiate|separate|know|identify|apart)/, /(same|identical|indistinguishable|look alike|look the same)/),
    p('Consequence: the reason for missing is lost, so exempt vs. missing cannot be counted or treated differently', /(count|treat|handle|analy|interpret|exclude|reason|meaning|exempt (lenders|rows|cases)|differently|misread|mislead|why)/)
  ]);

Q(3, 'Excel',
  'A column of ages uses the number 8888 to mean not applicable. Why is the average of that column not an average age?',
  '8888 is a code (a placeholder), not a real age. Excel treats it as a number and includes it in the average, which pulls the average far above any real age and makes it meaningless. The 8888 values must be excluded or recoded as blank/missing before averaging.',
  [
    p('8888 is a code/placeholder, not a real age', /(code|placeholder|not (a|an) (real |actual |valid )?(age|value)|flag|stands for|means? not applicable|sentinel|special value|isn.?t (a|an) (real )?age)/),
    p('The code is included in the average and distorts it', /(inflat|distort|skew|pull|rais|too (high|large|big)|wrong|mislead|meaningless|incorrect|includ)/),
    p('Fix: exclude or recode 8888 as blank/missing before averaging', /(exclude|remove|filter|blank|missing|recode|replace|ignore|drop|averageif|<>\s?8888|leave out|clean)/)
  ]);

Q(4, 'Excel',
  'The formula =SUM(Loans[Amount]) sums a column of a Table. Later, new rows are added to the Table. What happens to the result of the formula, and why?',
  'The result updates automatically to include the new rows. Loans[Amount] is a structured reference to the whole column of the Table, not a fixed cell range, and a Table expands when rows are added, so the reference grows with it.',
  [
    p('The result updates automatically and includes the new rows', /(updat|includ|recalcul|adjust|expand|grow|automatic|picks? up|add(s|ed)? (the )?new)/),
    p('Because it is a structured reference to the Table column (not a fixed range), and the Table expands', /(structured reference|table (column|expands|grows|resizes|auto)|refers? to the (whole |entire )?column|not (a )?fixed|dynamic|whole column|entire column|table.{0,30}(expand|grow|extend))/)
  ]);

Q(5, 'Excel',
  'The formula =B6 reads an input cell. When the formula is copied one row down, the copy reads the wrong cell. Which cell does the copy read, and how is the reference written so that every copy reads B6?',
  'The copy reads B7, because B6 is a relative reference and shifts down one row when copied. Writing the reference as an absolute reference, $B$6 (press F4), locks the column and the row so every copy reads B6.',
  [
    p('The copy reads B7', /\bb7\b/),
    p('Relative references shift when copied', /relative/),
    p('Use an absolute reference $B$6 (F4)', /(\$b\$6|absolute|\bf4\b|dollar)/)
  ]);

Q(6, 'Excel',
  'An analyst picks a value that several formulas use, such as a minimum loan amount or the year to report on. Why is that value placed in its own labeled input cell and not typed inside each formula that uses it?',
  'With one labeled input cell, the value is changed in a single place and every formula that refers to it updates. A number typed inside formulas is hidden, easy to miss, can be changed in some formulas and not others, and is hard for a reader to find or audit. A labeled cell documents the assumption.',
  [
    p('Change it in one place and all formulas update', /(one place|single place|once|all (the )?formulas|every formula|updat\w* automatically|chang\w* (in|at) one|one cell|single cell)/),
    p('Typed-in numbers are hidden/hard to audit and risk inconsistency or missed copies', /(hard.?cod|hidden|buried|magic number|audit|transparen|visible|document|label|assumption|error|inconsisten|miss|find)/)
  ]);

Q(7, 'Excel',
  'A check cell compares the result of a formula with an expected value. Why must the expected value come from a source other than the formula being checked?',
  'If the expected value came from the same formula, the check would always agree, even when the formula is wrong, because any mistake would be repeated on both sides. A check only catches errors if the expected value is independent, such as a published total, a control total, or a separate calculation.',
  [
    p('Using the same formula would always match (the same mistake repeated; circular)', /(same (error|mistake|logic|result|formula|way|calculation)|always (match|agree|pass|equal|be equal)|circular|repeat|copy|duplicate|identical|agree with itself)/),
    p('An independent source lets the check catch/verify errors', /(independent|different source|separate|catch|detect|verify|validat|test|outside|external|known|published|control total|another source|other source)/)
  ]);

Q(8, 'Excel',
  'Before anything in a dataset is counted or summed, the analyst works out what one row represents. Why does that come first?',
  'What one row represents (the grain, or unit of observation) decides what a count or sum means. If a row is an action, a product line or a person-year rather than the thing you think you are counting, counts and sums will be wrong, for example double counting or counting the wrong thing.',
  [
    p('A row\'s meaning (its grain / unit of observation) defines what counts and sums mean', /(grain|unit of observation|what (each|one|a) row|represent|level of detail|unit)/),
    p('Otherwise results are wrong: double counting or counting the wrong thing', /(double.?count|wrong|misinterpret|mislead|incorrect|not (the )?number of|different (thing|meaning)|inflate|meaning|error)/)
  ]);

Q(9, 'Excel',
  'A file has one row for each action that a lender reported on a mortgage application: a loan made, an application denied, or a loan bought from another lender. Why is the number of rows that a lender has in the file not the number of loans the lender made?',
  'Rows are actions, not loans. Some rows are denied applications (no loan was made) and some are loans purchased from other lenders (the lender did not make them). Only the rows whose action is a loan originated count as loans made, so you must filter to that action type before counting.',
  [
    p('Rows include denials and purchased loans, not only loans made', /(denied|denial|purchase|bought|other action|not all rows|different action|action (type|taken)|not (a )?loan)/),
    p('Filter/count only the originated (loans made) rows', /(filter|only (count|the|rows)|originat|restrict|select (the )?(rows|only)|limit to|only.{0,25}loans? (made|originated)|just (the )?loans? (made|originated))/)
  ]);

Q(10, 'Excel',
  'What does XLOOKUP do?',
  'XLOOKUP searches for a value (the key) in one range or column and returns the corresponding value from another range or column in the same position. It does an exact match by default, can return a custom result when nothing is found, and can look to the left or right.',
  [
    p('Searches for a value (key) in a column/range', /(search|look(s)? (up|for)|find|match|locat)/),
    p('Returns the corresponding value from another column/range', /(return|corresponding|same (row|position)|another (column|range|array)|result array|other column)/)
  ]);

Q(11, 'Excel',
  'A lookup table is searched by a key, the value that the lookup matches on. How many times should each key value appear in the lookup table, and why?',
  'Each key value should appear exactly once. If a key appears more than once, the lookup returns only the first match and silently ignores the others, so the result may be the wrong one.',
  [
    p('Exactly once (unique keys, no duplicates)', /(once|one time|exactly one|unique|only one|single|no duplicates?|not (be )?duplicat|primary key|one row)/),
    p('Duplicates make the lookup return only the first match / an ambiguous or wrong result', /(first (match|one|row|value|occurrence|hit)|ambiguous|which|only one (is )?returned|ignore|wrong|arbitrary|first)/)
  ]);

Q(12, 'Excel',
  'One lookup table holds the codes of several fields. Code 1 appears on one row for the field status and on another row for the field purpose, with a different label on each. A lookup on the code alone can return the label of the wrong field. Why, and what should the lookup match on?',
  'Code 1 is not unique in the table, because the same code is used by more than one field. A lookup on the code alone returns the first row it finds, which may belong to the wrong field. The lookup should match on both the field name and the code (a combined key, for example by joining them or using two lookup conditions).',
  [
    p('The code alone is not unique (it repeats across fields), so the lookup returns the first match', /(not unique|appears? (on )?more than once|repeat|duplicate|first match|first (row|one)|same code|ambiguous|used (in|by) (more|several|different|multiple)|shared)/),
    p('Match on both the field and the code (a combined/composite key)', /(both|combin|composite|concatenat|field (and|&|\+)|field name (and|&|\+)|two (columns|keys|conditions|criteria)|key (made|of)|code (and|&|\+) (the )?field)/)
  ]);

Q(13, 'Excel',
  'A lookup formula is filled down a table, and some rows of the table find no match in the lookup table. Name two possible reasons why a row finds no match.',
  'Possible reasons: (1) the key really is not in the lookup table (a missing or new code); (2) the keys differ in type, such as text versus number; (3) extra spaces or hidden characters; (4) different spelling or format, such as a missing leading zero or a prefix. Any two of these is a full answer.',
  [
    p('Data type mismatch (text vs. number)', /(text.{0,30}number|number.{0,30}text|data ?type|type mismatch|stored as text|formatted as)/),
    p('Extra/trailing spaces or hidden characters', /(space|trailing|leading space|hidden|invisible|non.?printing|character)/),
    p('Different spelling or format (leading zero, prefix, case, typo)', /(spell|typo|leading zero|prefix|different (format|form|code)|format|case|misspell|inconsistent)/),
    p('The key is not in the lookup table (missing/new value)', /(not (in|found in|present in|listed|included|exist)|missing (from|in)|doesn.?t exist|does not exist|absent|no (such|matching) (code|key|value|entry)|isn.?t (in|there)|new (code|value))/)
  ], 2);

Q(14, 'Excel',
  'One table writes an aircraft ID as N123AB. Another table drops the leading N and adds spaces at the end of the ID. Why does a lookup between the two tables fail, and what is done to the keys so that the lookup works?',
  'A lookup needs the keys to match exactly, and "N123AB" is not the same text as "123AB   ". To fix it, standardize both keys into the same form: remove the extra spaces with TRIM and add (or remove) the leading N so both tables use the same format.',
  [
    p('Lookup needs an exact match; the two strings are not identical', /(exact|not (the same|identical|equal|match)|different|doesn.?t match|does not match|mismatch)/),
    p('Remove extra spaces (TRIM)', /(trim|remove (the )?(extra |trailing )?spaces?|clean|strip)/),
    p('Standardize both keys to the same format (add/remove the N)', /(add (the |a )?n|prefix|standardi[sz]e|same (format|form)|consistent|concatenat|"n"\s?&|make (them|the keys) (the )?same|clean both|both (keys|tables)|leading n)/)
  ]);

Q(15, 'Excel',
  'What is a spilled range?',
  'A spilled range is the block of cells that a dynamic array formula fills automatically. The formula is entered in one cell, and its multiple results spill into the neighboring cells. The range resizes itself when the result changes, and it can be referenced with the # operator (for example A2#).',
  [
    p('The result of a dynamic array formula occupying several cells', /(dynamic array|array|multiple (cells|values|results)|several (cells|values)|neighbor|adjacent|fill|spill|many (cells|values))/),
    p('Entered in one cell, spills and resizes automatically (referenced with #)', /(one cell|single cell|top.?left|automatic|resiz|grow|shrink|#|reference|first cell)/)
  ]);

Q(16, 'Excel',
  'One sheet gets a subset of the rows of a table from a FILTER formula. Another sheet gets the same rows by copy and paste. How do the two sheets differ when the source table changes?',
  'The FILTER sheet is live: it recalculates and its result changes when the source table changes. The pasted sheet is a static snapshot of values, so it stays the same and becomes out of date.',
  [
    p('The FILTER sheet updates automatically when the source changes', /(updat|recalcul|refresh|dynamic|live|automatic|reflect|follow|changes? (with|along))/),
    p('The pasted copy is static and becomes outdated', /(static|stay(s)? (the same|unchanged)|not (update|change)|outdated|out of date|stale|old|fixed|frozen|snapshot|does ?n.?t (update|change)|remain)/)
  ]);

Q(17, 'Excel',
  'What is the difference between the mean and the median?',
  'The mean is the average: the sum of the values divided by how many there are. The median is the middle value when the data are sorted (the 50th percentile). The mean is pulled by extreme values, while the median is resistant to outliers.',
  [
    p('Mean = average (sum divided by count)', /(average|sum.{0,25}(divid|\/|over|by)|add(ed)? up|arithmetic)/),
    p('Median = middle value of sorted data (50th percentile)', /(middle|50(th)? percentile|half (above|below|the)|center|centre|halfway|midpoint)/),
    p('The mean is sensitive to outliers; the median is not', /(outlier|extreme|skew|robust|sensitiv|resistant|affected|influenc)/)
  ], 2);

Q(18, 'Excel',
  'A distribution has a long tail of very large values. Is the mean above or below the median, and why?',
  'The mean is above the median. The very large values pull the mean upward, while the median depends only on the middle position and is barely affected by how large the extreme values are.',
  [
    p('The mean is above (higher than) the median', /(mean|average) (is |would be |will be |lies |sits |ends up )?(above|higher|greater|larger|bigger|more than|exceeds?|over)(?! or (below|lower|less))/, /(above|higher|greater|larger|bigger) than (the )?median/, /median (is |would be |will be )?(below|lower|less|smaller) than (the )?(mean|average)/),
    p('Large values pull the mean up', /(pull|drag|inflat|rais|push|skew|extreme|outlier|tail|affected|sensitiv|big values|large values)/),
    p('The median is not affected by the size of extremes (it depends on the middle/position)', /(median).{0,80}(not|less|robust|resist|middle|position|rank|unaffected|barely)/)
  ], 2);

Q(19, 'Excel',
  'What does the standard deviation measure?',
  'The standard deviation measures how spread out the values are around the mean: roughly the typical distance of a value from the mean. A larger standard deviation means more variability.',
  [
    p('Spread / dispersion / variability of the data', /(spread|dispersion|variab|vary|varies|volatil|scatter|how (far|much).{0,30}(differ|vary))/),
    p('Measured around the mean (typical distance from the mean)', /(from the mean|around the mean|about the mean|away from|distance|typical|average (distance|deviation)|around (the )?average)/)
  ]);

Q(20, 'Excel',
  'What are the quartiles, and what is the interquartile range (IQR)?',
  'The quartiles are three values that split the sorted data into four equal-sized parts: Q1 (25th percentile), Q2 (the median, 50th percentile) and Q3 (75th percentile). The IQR is Q3 minus Q1, the range that covers the middle 50% of the data.',
  [
    p('Quartiles split sorted data into four parts (Q1 = 25th, Q2 = median, Q3 = 75th percentile)', /(four|\b4\b|quarter|25(th)?|75(th)?|\bq1\b|\bq3\b)/),
    p('IQR = Q3 - Q1', /(q3\s*(minus|[-−–])\s*q1|third.{0,25}(minus|-|−|–).{0,25}first|75.{0,25}(minus|-|−|–).{0,25}25|difference (between|of).{0,50}(q3|third|75|upper).{0,50}(q1|first|25|lower)|q1.{0,20}(to|and).{0,10}q3)/),
    p('IQR covers the middle 50% of the data (a measure of spread)', /(middle (50|half|fifty)|50\s?%|spread|range of the middle|half of the data)/)
  ]);

Q(21, 'Excel',
  'What does a histogram show?',
  'A histogram shows the distribution of one numeric variable. The values are split into bins (intervals), and the height of each bar is the count (frequency) of observations in that bin, so you can see the shape, center, spread, skew and outliers.',
  [
    p('The distribution/shape of a numeric variable', /(distribution|shape|spread|skew|frequenc|pattern)/),
    p('Bars show how many observations fall in each bin/interval', /\b(bins?|intervals?|ranges?|buckets?|groups?|counts?|how many|number of|frequenc\w*)\b/)
  ]);

Q(22, 'Excel',
  'What is a z-score?',
  'A z-score is (value - mean) / standard deviation. It says how many standard deviations a value is above (positive) or below (negative) the mean, which lets you compare values on different scales and spot unusual values.',
  [
    p('The number of standard deviations a value is from the mean', /(standard deviations?|\bstd\b|\bsd\b).{0,50}(from|away|above|below)|how many standard/),
    p('Formula: (value - mean) / standard deviation', /\(?\s*(x|value|observation)\s*[-−–]\s*(the )?(mean|μ|average|x.?bar)\s*\)?\s*(\/|÷|divided by|over)\s*(the )?(standard deviation|sd|std|σ|s\b)/, /(minus|subtract\w*) (the )?(mean|average).{0,40}(divid|over|\/|÷).{0,30}(standard|sd|std)/),
    p('Used to compare or standardize values, or find outliers', /(outlier|compare|standardi[sz]|unusual|extreme|different (scales|units)|normali[sz])/)
  ], 2);

Q(23, 'Excel',
  'An analyst removes outliers before reporting a mean. Name two facts about the removal that the report should give the reader, so that the reader can judge the mean.',
  'The report should say (1) how many observations were removed (the count or share of the data), and (2) the rule used to decide what is an outlier (for example more than 3 standard deviations from the mean, or beyond 1.5 IQR). Showing the mean with and without the removal is also helpful.',
  [
    p('How many observations/what share were removed', /(how many|number of (rows|observations|values|records|outliers|cases|loans)|percent|share|proportion|fraction|count|\d+ (observations|rows|values))/),
    p('The rule/criterion/threshold used to define an outlier', /(rule|criteri|threshold|cutoff|cut-off|cut off|definition|defin|standard deviations?|z.?score|iqr|percentile|method|how (they|outliers) (were|are) (identified|defined|chosen))/),
    p('The mean before (or with and without) the removal', /(before|with and without|both|unadjusted|original|full sample|including|without)/)
  ], 2);

Q(24, 'Excel',
  'A table ranks lenders by mean loan amount, and the lender at the top made only one loan. What other figure should the table show beside each mean, and why?',
  'The table should show the number of loans (the count, or n) beside each mean. A mean based on one loan is just that one loan and is not reliable or representative, so the count tells the reader how much data supports each mean.',
  [
    p('The count / number of loans (n) for each lender', /(count|number of loans|\bn\b|sample size|number of observations|how many|number of (rows|obs))/),
    p('A mean from very few loans is unreliable/not representative', /(reliab|represent|noisy|noise|small sample|few|one loan|single|only one|misleading|meaningful|confidence|unstable|variab|support)/)
  ]);

Q(25, 'Excel',
  'A PivotTable is built on a source table of many rows. Each cell of the PivotTable shows one figure. Which rows of the source table does that figure come from, and how is the figure computed from them?',
  'Each cell comes from the source rows that match that cell\'s row label and column label (and any filters), that is, the rows in the intersection. The figure is a summary of those rows using the chosen function, such as sum, count or average, applied to the value field.',
  [
    p('The rows that match the cell\'s row and column labels (and filters)', /(match|belong|fall|intersection|correspond|meet|both|row (label|item|field).{0,50}column|filter|that (row|category))/),
    p('Computed with the chosen summary function (sum, count, average...)', /(sum|count|average|aggregat|summari[sz]e|function|\bmin\b|\bmax\b)/)
  ]);

Q(26, 'Excel',
  'A PivotTable counts loans, with the loan purpose in Rows and the year in Columns. The cell for home purchase loans in 2022 shows 40% when the values are shown as "% of Column Total" and 45% when they are shown as "% of Row Total". What is the denominator of each percentage?',
  '"% of Column Total": the denominator is the total number of loans in 2022 (the whole 2022 column, all purposes). "% of Row Total": the denominator is the total number of home purchase loans across all years (the whole home purchase row).',
  [
    p('% of Column Total: denominator = all loans in 2022 (the whole column, all purposes)', /column.{0,90}(all (the )?(loan|purpose)|total (number )?(of )?loans|every purpose|(2022|that year|same year) (total|column))/, /(total|all)( the| number of)? loans.{0,30}(in|for|during|of|from|made in) (the year )?2022/, /2022 (column )?total/, /(column|that column).{0,40}(2022|year)/),
    p('% of Row Total: denominator = all home purchase loans across all years (the whole row)', /row.{0,90}(all years|every year|across (the )?(all )?years|all (the )?(columns|years)|home purchase (loans )?(total|in all|across|over))/, /(total|all)( the| number of)? home purchase(s)?( loans)?.{0,40}(all|every|across|over|in) (the )?years?/, /(total|all)( the| number of)? home purchase loans/)
  ]);

Q(27, 'Excel',
  'A column holds 1 on denied applications and 0 on every other row. What does the sum of the column tell you, and what does the average of the column tell you?',
  'The sum is the number of denied applications (a count of the 1s). The average is the share (proportion or rate) of rows that were denied, that is, the denial rate.',
  [
    p('Sum = the number (count) of denied applications', /(number|count|how many|total).{0,40}(denied|denials|denial|1s|ones)|(denied|denials).{0,40}(number|count|total)/),
    p('Average = the share / proportion / rate denied (denial rate)', /(average|mean).{0,70}(share|proportion|percent|rate|fraction|%)|(denial|denied) (rate|share|proportion|percentage)|(share|proportion|percent|fraction).{0,40}denied/)
  ]);

Q(28, 'Excel',
  'Four groups of applicants each have a denial rate, and the groups differ greatly in size. Why is the average of the four rates not the denial rate of all applicants together?',
  'A simple average of the four rates gives each group the same weight, no matter how many applicants it has. The overall denial rate must weight each group by its size: total denials divided by total applicants.',
  [
    p('A simple average gives every group equal weight and ignores group size', /(equal(ly)? weight|same weight|ignor\w* (the )?(size|number)|regardless of (the )?size|doesn.?t (account|consider|take)|does not (account|consider|take)|not weighted|unweighted|treats? (each|all|the) groups?|size)/),
    p('The overall rate is a weighted average (total denials / total applicants)', /(weight|total (number of )?(denials|denied).{0,40}(divid|\/|over|by).{0,40}total|overall.{0,40}(divid|total)|pool|combine the (counts|numbers))/)
  ]);

Q(29, 'Excel',
  'When five years of loans are combined, low-income borrowers paid a lower average interest rate than high-income borrowers. Within each single year, the two groups paid the same average rate. How can the combined average be lower for low-income borrowers?',
  'The groups have a different mix of years. Interest rates differ from year to year, and low-income borrowers made more of their loans in low-rate years (and high-income borrowers more in high-rate years), so their combined average is lower even though within each year they pay the same. This is a composition effect (Simpson\'s paradox).',
  [
    p('Interest rates differ from year to year', /(rates? (were|was|are) (lower|higher)|(lower|higher) (rate|interest)|rates? (change|differ|vary|varied|fell|rose)|different (rates|years)|years? (differ|have different))/),
    p('The two groups have a different mix of loans across years (different weights)', /(more (of their )?loans|share|mix|compos|distribution|weight|proportion|concentrated|different (number|numbers|amounts)|unequal|more borrowers)/),
    p('This is a composition effect / Simpson\'s paradox', /(simpson|composition|mix effect|confound)/)
  ], 2);

Q(30, 'Excel',
  'A lender changed its name, so a PivotTable grouped by lender name shows the lender on two rows. What kind of column should the PivotTable group on instead of the name?',
  'Group on a stable unique identifier (an ID or code for the lender, such as a lender ID number). An ID stays the same when the name changes, so all of the lender\'s rows are grouped together.',
  [
    p('An ID / identifier / code column', /(\bid\b|identifier|code|key|number|\blei\b|rssd|charter)/),
    p('Stable and unique: it does not change when the name changes', /(stable|unique|doesn.?t change|does not change|same|permanent|consistent|constant|unchanging|never change)/)
  ]);

Q(31, 'Excel',
  'A PivotTable sums the year-end assets of a bank over ten years, and it sums the net income of the bank over the same ten years. Why is the ten-year sum of net income meaningful and the ten-year sum of year-end assets not?',
  'Net income is a flow: it is earned over a period, so the yearly amounts add up to the total earned in ten years. Year-end assets are a stock (a balance at one point in time). Adding them counts the same assets again and again, so the sum has no meaning; use the latest value or the average instead.',
  [
    p('Net income is a flow earned over a period, so yearly amounts add up', /(flow|over (a|the) (period|year)|earned (during|over|in)|each year.{0,40}(new|separate|earn)|cumulative|total (earned|income)|accumulat|adds? up)/),
    p('Assets are a stock/balance at a point in time', /(stock|point in time|snapshot|balance|at (one|a) (point|moment)|year.?end (value|balance|amount)|level)/),
    p('Summing assets counts the same assets repeatedly (use average or latest value)', /(double.?count|repeat|same assets|counts? (the same|again)|carry|overlap|again and again|average|meaningless|latest)/)
  ], 2);

Q(32, 'Excel',
  'Why is a figure from a PivotTable checked against the same figure computed with a formula?',
  'A PivotTable can be set up wrongly without any sign of it: a stale source, a filter, the wrong field or summary function (count instead of sum), or hidden or blank rows. Computing the same figure independently with a formula (such as SUMIFS or COUNTIFS) and getting the same number confirms the PivotTable is right; a difference tells you to investigate.',
  [
    p('To verify accuracy / catch errors', /(error|mistake|accura|wrong|catch|verif|validat|confirm|trust|confidence|correct)/),
    p('A PivotTable can be misconfigured or stale (filters, wrong function, not refreshed, hidden rows)', /(refresh|stale|filter|setting|configur|wrong (field|function|summary)|count (vs|instead)|hidden|blank|excluded|set up|setup|source)/),
    p('The formula is an independent method; agreement gives confidence, differences are investigated', /(independent|different (method|way)|second|separate|formula|cross.?check|reconcil|compare|agree|match)/)
  ], 2);

Q(33, 'Excel',
  'A table has one row per product on an order, so an order with three products has three rows. Why does counting the rows not give the number of orders?',
  'Each row is a product (an order line), not an order. An order with several products appears on several rows, so counting rows counts such an order several times and overstates the number of orders.',
  [
    p('Rows are products / order lines, not orders', /(product|line item|order line|item|lines)/),
    p('Orders with several products are counted more than once (overcount)', /(multiple|more than once|several|repeat|duplicat|twice|three times|counted (again|more)|overcount|inflat|each product)/)
  ]);

Q(34, 'Excel',
  'A table has one row per product on an order, so an order ID repeats on several rows. A helper column, called a first-occurrence flag, holds 1 on the first row where each order ID appears and 0 on every later row with the same order ID. What does the sum of that column give, and why?',
  'The sum gives the number of distinct (unique) orders. Each order ID has exactly one row flagged 1, its first row, so adding up the 1s counts each order once.',
  [
    p('The number of distinct/unique orders', /(distinct|unique|different)/),
    p('Because each order has exactly one row flagged 1, so each order is counted once', /(once|one row|exactly one|only (the )?first|each order (has|gets|is)|one 1|single|one flag)/)
  ]);

Q(35, 'Excel',
  'A PivotTable shows the number of distinct customers in each year. Why is the sum of the yearly figures larger than the number of distinct customers in the whole file?',
  'A customer who is active in more than one year is counted in each of those years. Summing the yearly distinct counts therefore counts that customer several times, while the distinct count for the whole file counts each customer only once.',
  [
    p('The same customer appears in more than one year', /(same customer|customers? (appear|buy|order|active|return|come back|repeat|show up)|more than one year|multiple years|several years|each year|every year|repeat customers?)/),
    p('Summing counts them multiple times; the whole-file distinct count counts each once', /(double.?count|counted (twice|more than once|again|multiple)|once|overlap|counted in (each|every|more than one)|duplicate|multiple times|several times)/)
  ]);

Q(36, 'Excel',
  'What is a cohort of customers?',
  'A cohort is a group of customers who share a common starting point or characteristic, usually the period when they first bought or signed up (for example, all customers whose first purchase was in January 2024). Cohorts are tracked over time to compare behavior such as retention.',
  [
    p('A group of customers who share a characteristic, usually the same start period (first purchase/sign-up)', /(group|set|segment).{0,70}(same|share|common|similar|characteristic|acquired|first|joined|started|signed)|(same|share|common).{0,50}(first|start|join|acqui|sign|period|time)/),
    p('Followed over time to compare behavior (e.g. retention)', /(over time|track|follow|retention|compar|behavio|later|subsequent|period)/)
  ]);
