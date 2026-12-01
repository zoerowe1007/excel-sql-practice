/* SQL questions 37-67 and Excel + SQL questions 68-70.
   Uses the helpers p() and Q() defined in questions-excel.js. */

Q(37, 'SQL',
  'What is a relational database?',
  'A relational database stores data in several tables made of rows and columns, and the tables are linked to each other through keys (primary keys and foreign keys). Data are retrieved and combined with SQL.',
  [
    p('Data stored in tables of rows and columns', /(tables?|rows? and columns|rows|columns)/),
    p('Tables are related/linked through keys (joined)', /(link|related|relationship|connect|relate|join|keys?|common (column|field)|between tables)/)
  ]);

Q(38, 'SQL',
  'Why does the database of a firm split its data across many tables and not keep everything in one wide table?',
  'Splitting the data lets each fact be stored once instead of being repeated on many rows (less redundancy and less storage). That keeps the data consistent and makes updates easier and less error-prone, because a change is made in one place. Each table also describes one kind of thing, and tables are joined when needed.',
  [
    p('Avoids repeating (redundant/duplicated) data: each fact is stored once', /(redundan|duplicat|repeat|repetition|once|same (data|information)|multiple times)/),
    p('Keeps data consistent and easier/safer to update', /(consisten|updat|error|anomal|accura|integrity|change in one place|one place|mistake)/),
    p('Saves storage / each table is about one entity / easier to manage', /(storage|space|efficien|one (entity|subject|type|topic|thing)|organi[sz]|performance|size|manage|logical)/)
  ], 2);

Q(39, 'SQL',
  'Does a SELECT query change the data stored in the tables? Explain.',
  'No. A SELECT query only reads data and returns a result; the tables stay unchanged. Changing stored data is done with other statements such as INSERT, UPDATE and DELETE.',
  [
    p('No, it does not change the stored data', /(^no\b|\bno[,.;:!]|does ?n.?t|does not|never|read.?only|unchanged|not (change|modify|alter|affect|updat)|cannot (change|modify|alter))/),
    p('It only reads/retrieves and returns a result (changes need INSERT/UPDATE/DELETE)', /(read|retriev|return|display|view|result|copy|query only|insert|update|delete|just (look|show))/)
  ]);

Q(40, 'SQL',
  'Do the rows of a database table have a built-in order, and what does that mean for the result of a query with no ORDER BY?',
  'No. A table is an unordered set of rows. Without an ORDER BY, the order of the result is not guaranteed and may differ between runs, so you must not rely on it; use ORDER BY whenever the order matters.',
  [
    p('No built-in order: a table is an unordered set of rows', /(\bno (built.?in |guaranteed |inherent |natural |fixed |defined |specific )?order(?! by)|not (have|guarantee|in|ordered|sorted)|unordered|no guarantee|arbitrary|any order|random|unspecified|undefined|^no\b|\bno[,.;:!])/),
    p('Without ORDER BY the result order is not guaranteed (may vary); use ORDER BY', /(not guarantee|may (vary|change|differ)|can (vary|change|differ)|unpredict|any order|(use|add|include|specify|need) order by|can.?t rely|cannot rely|don.?t rely|do not rely|inconsistent|arbitrary|no guarantee|random)/)
  ]);

Q(41, 'SQL',
  'What is the grain of a table?',
  'The grain is what one row of the table represents, its level of detail: for example, one row per order, per order line, or per customer per month. Knowing the grain tells you what a count of rows means.',
  [
    p('What one row represents / the level of detail', /(one row|each row|a row|what.{0,25}row|level of detail|detail|represent|meaning of (a|each|one) row)/),
    p('The unit of the table (e.g. one row per order line / per customer)', /(unit|entity|record|\bper\b|each (order|customer|product|item|loan|line)|identif|uniqu)/)
  ]);

Q(42, 'SQL',
  'What is a primary key?',
  'A primary key is a column (or a set of columns) whose value uniquely identifies each row of a table. Its values are never duplicated and never NULL.',
  [
    p('Uniquely identifies each row of a table', /(unique|identif)/),
    p('No duplicates and no NULLs; one column or a set of columns', /(no (duplicate|repeat|nulls?)|not (null|empty|blank|duplicate|repeat)|one (per|for) row|each row (has|is)|column|field|every row|never)/)
  ]);

Q(43, 'SQL',
  'What is a foreign key?',
  'A foreign key is a column in one table whose values refer to the primary key of another table. It links the two tables, so rows can be matched and joined, and it ties each row to the related row in the other table.',
  [
    p('A column that refers to/matches the primary key of another table', /(refer|reference|point|match|correspond|primary key (of|in)|links? to|ties|primary key)/),
    p('It links the tables (used to join/relate them)', /(link|join|connect|relat|relationship)/)
  ]);

Q(44, 'SQL',
  'What does the SELECT clause do, and what does the FROM clause do?',
  'SELECT chooses which columns or expressions appear in the result. FROM names the table (or tables) the data come from.',
  [
    p('SELECT chooses the columns/expressions to return', /select.{0,70}(column|field|what|expression|return|show|display|choose|pick|list|specif)|(column|field).{0,50}(return|show|display|result)/),
    p('FROM names the table(s) the data come from', /from.{0,70}(table|source|where (the )?data|dataset|come|specif)/)
  ]);

Q(45, 'SQL',
  'What does the WHERE clause do?',
  'WHERE filters the rows: it keeps only the rows for which the condition is true and drops the others. It is applied to individual rows before any grouping.',
  [
    p('Filters rows (keeps only rows that meet a condition)', /(filter|keep|restrict|limit|only (the )?rows|subset|select(s)? rows|remove|exclude)/),
    p('Based on a condition that must be true (applied to rows, before grouping)', /(condition|true|criteri|before (group|aggregat)|each row|specif)/)
  ]);

Q(46, 'SQL',
  'A filter is written color = \'Red\' OR color = \'Blue\' AND price > 100. Does it keep red rows with a price of 100 or less, and why? What is added to the filter so that the price condition applies to both colors?',
  'Yes, it keeps red rows with a price of 100 or less. AND is evaluated before OR, so the filter means color = \'Red\' OR (color = \'Blue\' AND price > 100); the price test applies only to blue rows and every red row passes. Adding parentheses, (color = \'Red\' OR color = \'Blue\') AND price > 100, makes the price condition apply to both colors.',
  [
    p('Yes, red rows with a price of 100 or less are kept', /\byes\b|(does|will|would) keep|keeps? (the )?red|red rows? (are|is|would be) (kept|included)/),
    p('AND is evaluated before OR (precedence)', /(precedence|before (the )?or|and (is|are|gets?|will be) (evaluated|processed|done|run|applied|read) (first|before)|binds? (tighter|first)|and first|and takes|and has (a )?higher|higher (priority|precedence))/),
    p('Add parentheses around the OR condition', /(parenthes|brackets?|\(\s*color)/)
  ]);

Q(47, 'SQL',
  'What does LIMIT do, and why is it usually used together with ORDER BY?',
  'LIMIT restricts the number of rows the query returns. Without ORDER BY the rows are in no guaranteed order, so LIMIT would return an arbitrary set of rows; with ORDER BY it returns a meaningful top-N (for example the 10 largest).',
  [
    p('LIMIT restricts the number of rows returned', /(limit|restrict|cap|only|first n|top n|number of rows|maximum|max|how many rows)/),
    p('Without ORDER BY the rows returned are arbitrary; ORDER BY makes top-N meaningful', /(arbitrary|random|no (guarantee|order)|not (guarantee|defined|ordered)|unpredict|which rows|top|highest|lowest|largest|smallest|meaningful|sorted|consisten|reproducib)/)
  ]);

Q(48, 'SQL',
  'In a query on a table of orders, what does COUNT(*) count, and what does COUNT(DISTINCT customer_id) count?',
  'COUNT(*) counts the rows (here, every row of the orders table). COUNT(DISTINCT customer_id) counts the number of different (unique) customers, so a customer with many orders is counted once.',
  [
    p('COUNT(*) counts rows', /(count\(\*\)|count \*|\*).{0,70}(row|record|line|order)|(row|record).{0,50}count|(all )?rows/),
    p('COUNT(DISTINCT customer_id) counts unique/different customers', /(distinct|unique|different).{0,70}(customer|id)|(customer|id).{0,50}(distinct|unique|different)/)
  ]);

Q(49, 'SQL',
  'What does NULL mean?',
  'NULL means that a value is missing or unknown (no value is stored). It is not the same as zero or an empty string.',
  [
    p('A missing/unknown value (no value stored)', /(missing|unknown|no value|absent|not (available|known|recorded|applicable|stored)|empty|nothing|undefined|blank)/),
    p('It is not the same as zero or an empty string', /(not (the same as |equal (to )?|a )?(zero|0|empty (string|text)|blank)|isn.?t (zero|0|an empty)|different (from|than) (zero|0|empty)|rather than zero|instead of zero)/)
  ], 1);

Q(50, 'SQL',
  'Why does WHERE color = NULL return no rows, and what is written instead?',
  'NULL means unknown, so any comparison with NULL (including = NULL) is unknown, not true, and WHERE keeps only rows where the condition is true. To find the NULLs, write WHERE color IS NULL (or IS NOT NULL for the others).',
  [
    p('A comparison with NULL is unknown (never true), so no row passes', /(unknown|never (true|equal)|not (true|equal)|neither|null.{0,40}(not equal|isn.?t equal|equal to nothing)|can.?t be compared|cannot be compared|false|can.?t be equal)/),
    p('Write IS NULL', /is\s+null/)
  ]);

Q(51, 'SQL',
  'A column of colors holds NULL on some rows. Does WHERE color <> \'Red\' keep those rows? Explain.',
  'No. For a NULL row, NULL <> \'Red\' evaluates to unknown, not true, so WHERE drops the row. To keep the NULL rows, add OR color IS NULL.',
  [
    p('No, the NULL rows are not kept', /\bno\b|(does ?n.?t|does not|won.?t|will not|not) (keep|include|return)|excluded|dropped|removed|filtered out|left out/),
    p('Because comparing NULL gives unknown, not true', /(unknown|not true|neither|null.{0,50}(compar|equal)|can.?t be compared|cannot be compared)/),
    p('To keep them add OR color IS NULL', /(is null|or .{0,30}null|coalesce|ifnull)/)
  ], 2);

Q(52, 'SQL',
  'Why is a value rounded only when it is displayed, and not before it is used in another calculation?',
  'Rounding throws away precision. If a value is rounded before it is used in later calculations, the small rounding errors carry into the results and can add up. So calculations use the full-precision value, and rounding is done only at the end for display.',
  [
    p('Rounding loses precision / introduces error', /(precision|accura|rounding error|error|inaccura|lose|lost|discard|information|distort|differ)/),
    p('The errors carry into and accumulate in later calculations', /(accumul|compound|propagat|downstream|add up|snowball|build up|carr(y|ies) (over|into|through|forward)|errors? (in|into|carr))/),
    p('Round only at the end, for display', /(at the end|at the last|final (step|result|answer)|for display|for presentation|only (to )?(display|show)|display only|last step)/)
  ], 2);

Q(53, 'SQL',
  'A table holds three years of orders. What goes wrong when sales are grouped by the month number (1 to 12) alone?',
  'The same month from different years is combined into one group (all Januaries of the three years are added together), so the years are mixed and you get no month-by-month history. Group by year and month (for example a year-month value) instead.',
  [
    p('The same month of different years is combined into one group', /(combin|mix|lump|merg|add|together|same month|all (the )?(januar|years)|different years|across years|each year|three years|every year)/),
    p('Group by year and month (year-month)', /(year (and|&|\+|,)|and year|year.?month|year-month|both (year|month)|include (the )?year|by year)/)
  ]);

Q(54, 'SQL',
  'What does CASE do, and what is an Excel function that does the same job?',
  'CASE is conditional logic in SQL (if/then/else): it checks conditions in order and returns the value for the first one that is true (or an ELSE value). The Excel equivalents are IF (including nested IF), IFS, or SWITCH.',
  [
    p('Conditional (if/then/else) logic that returns a value depending on conditions', /(condition|\bif\b|when|then|else|logic|depending|branch)/),
    p('Excel equivalent: IF / IFS / SWITCH', /(\bifs?\b|switch)/)
  ]);

Q(55, 'SQL',
  'A table has 100 rows, and the column phone is NULL on 20 of them. What does COUNT(*) return, and what does COUNT(phone) return?',
  'COUNT(*) returns 100 because it counts all rows. COUNT(phone) returns 80 because COUNT on a column counts only the rows where that column is not NULL.',
  [
    p('COUNT(*) = 100', /\b100\b/),
    p('COUNT(phone) = 80', /\b80\b/),
    p('COUNT(column) skips NULLs (counts only non-NULL values)', /(non.?null|not null|only (the )?(rows|values)|skips?|ignores?|excludes?|doesn.?t count|does not count|not counted)/)
  ], 2);

Q(56, 'SQL',
  'What does GROUP BY do?',
  'GROUP BY puts the rows that have the same value(s) in the named column(s) into one group. Aggregate functions such as SUM, COUNT or AVG are then calculated for each group, and the query returns one row per group.',
  [
    p('Groups rows that share the same value(s)', /(group|combin|collapse|bucket|categor|same value|share)/),
    p('Aggregates are computed per group; one row per group', /(aggregate|sum|count|avg|average|per group|each group|one row (per|for)|summari[sz])/)
  ]);

Q(57, 'SQL',
  'A query has SELECT region, product, SUM(sales) and GROUP BY region. Why does the query fail?',
  'The column product is neither in the GROUP BY nor inside an aggregate function. Every non-aggregated column in SELECT must appear in GROUP BY (or be aggregated), because each region group contains many products and the database cannot know which product to show.',
  [
    p('product is not in the GROUP BY (and not aggregated)', /product.{0,70}(not|isn.?t|missing|neither).{0,50}(group|aggregat)|(not|isn.?t|missing).{0,40}(in|from) (the )?group by/),
    p('Rule: every non-aggregated SELECT column must be in GROUP BY or aggregated', /(must|need|has to|have to|required|every|each|all).{0,70}(group by|aggregat)|(group by|aggregat).{0,70}(must|need|every|each|all)/),
    p('A region group has several products, so it is ambiguous which one to show', /(more than one|several|multiple|many|which (one|product|value)|ambiguous|can.?t (know|tell|decide)|cannot (know|tell|decide))/)
  ], 2);

Q(58, 'SQL',
  'What is the difference between WHERE and HAVING?',
  'WHERE filters individual rows before they are grouped and cannot use aggregate functions. HAVING filters the groups after GROUP BY and aggregation, so it can use aggregates such as SUM or COUNT.',
  [
    p('WHERE filters rows, before grouping', /(where).{0,110}(row|before|prior)|before (the )?(group|aggregat)/),
    p('HAVING filters groups, after aggregation (can use aggregates)', /(having).{0,110}(group|after|aggregat)|after (the )?(group|aggregat)/)
  ]);

Q(59, 'SQL',
  'A query has ORDER BY, WHERE, LIMIT and GROUP BY clauses. In which order does the database carry out those four clauses?',
  'WHERE first (filter rows), then GROUP BY (form groups), then ORDER BY (sort the result), and LIMIT last (cut the number of rows).',
  [
    p('WHERE comes before GROUP BY', /where.{0,60}group by/),
    p('GROUP BY comes before ORDER BY', /group by.{0,60}order by/),
    p('ORDER BY comes before LIMIT (LIMIT is last)', /order by.{0,60}limit|limit (is |comes |goes |runs |happens )?(last|at the end|after)/)
  ]);

Q(60, 'SQL',
  'What does a join do?',
  'A join combines rows from two (or more) tables into one result by matching rows on related columns, usually a foreign key matched to a primary key.',
  [
    p('Combines rows of two or more tables', /(combin|merg|link|connect|bring|put together|match|append|together)/),
    p('Rows are matched on related column(s) (keys)', /(match|related|common|key|column|condition|relationship|corresponding)/)
  ]);

Q(61, 'SQL',
  'What does the ON clause of a join tell the database?',
  'The ON clause gives the join condition: it tells the database which columns to compare so it knows which row of one table matches which row of the other (for example orders.customer_id = customers.customer_id).',
  [
    p('It gives the join condition / how rows match', /(condition|how|match|criteri|rule|which (rows|columns)|relat|link)/),
    p('It names the columns that are compared (e.g. foreign key = primary key)', /(column|key|equal|=|\bid\b)/)
  ]);

Q(62, 'SQL',
  'What is a one-to-many relationship, and which of the two tables holds the foreign key?',
  'In a one-to-many relationship, one row in the first table (for example a customer) matches many rows in the second table (their orders). The "many" table holds the foreign key that points to the primary key of the "one" table.',
  [
    p('One row in one table relates to many rows in the other', /(one .{0,100}(many|multiple|several)|a single .{0,100}(many|multiple)|\b1\b.{0,10}to.{0,10}(many|n)\b)/),
    p('The "many" table holds the foreign key', /(foreign key).{0,70}(many|orders|child|order table)|(many|orders|child).{0,60}foreign key/)
  ]);

Q(63, 'SQL',
  'What is the difference between an inner join and a left join?',
  'An inner join returns only the rows that have a match in both tables. A left join returns every row of the left (first) table, and where there is no match in the right table the right-hand columns are NULL.',
  [
    p('Inner join: only rows that match in both tables', /inner.{0,90}(only|match|both|common)|(only|just).{0,40}match/),
    p('Left join: all rows of the left table, even without a match', /left.{0,120}(all|every|keep|include|regardless)|all (the )?rows (from|of|in) the left/),
    p('Unmatched rows get NULLs for the right table columns', /null/)
  ], 2);

Q(64, 'SQL',
  'A left join from customers to orders is followed by WHERE orders.status = \'Shipped\'. What happens to the customers with no order, and where is the condition written so that those customers stay in the result?',
  'Customers with no order have NULL in orders.status, so the WHERE condition is not true and those customers are removed. The query behaves like an inner join. To keep them, move the condition into the ON clause of the join: LEFT JOIN orders ON ... AND orders.status = \'Shipped\'.',
  [
    p('Customers without orders are removed/lost from the result', /(removed|dropped|lost|excluded|filtered out|disappear|eliminated|gone|discard|not (kept|included|returned|shown)|are filtered|drops|eliminat)/),
    p('Because their status is NULL, so the condition is not true (it acts like an inner join)', /(null|inner join|unknown|not true)/),
    p('Move the condition into the ON clause', /(\bon\b.{0,50}(clause|condition|and)|in the on|into the on|join (condition|clause)|after the on|and orders\.status|on clause)/)
  ]);

Q(65, 'SQL',
  'What is an anti-join, and how is it written with a left join?',
  'An anti-join returns the rows of one table that have no match in another table (for example customers with no orders). With a left join, join the tables and then keep the rows where the key from the right table IS NULL: LEFT JOIN orders ... WHERE orders.customer_id IS NULL.',
  [
    p('Rows of the left table that have no matching row in the right table', /(no match|without (a )?match|don.?t have|do not have|not (in|found|exist|present|match)|no (matching|corresponding)|missing|have no|doesn.?t have)/),
    p('Written as LEFT JOIN ... WHERE right.key IS NULL', /(left join).{0,160}(is null)|is null.{0,120}left join|where .{0,70}is null/)
  ]);

Q(66, 'SQL',
  'The orders table records a total of 500 for one order, and that order has three rows in the order lines table. A query joins orders to order lines and sums the order total. What does the sum give for this order, and why?',
  'The sum gives 1500 (3 x 500), not 500. The join repeats the order row once for each of its three order lines, so the order total of 500 appears on three rows and is added three times.',
  [
    p('The sum is 1500 (not 500)', /\b1,?500\b/),
    p('The order row is repeated for each of its 3 order lines, so the total is added 3 times', /(repeat|duplicat|each (of the )?(three|3|line|row)|three times|3 times|multipl|counted (three|3)|fan|once per line|every line|triple|three)/)
  ]);

Q(67, 'SQL',
  'A join can repeat rows of the starting table or drop them. To find out whether that happened, an analyst makes one count in the starting table before the join and makes the same count in the joined result. What does the analyst count?',
  'The analyst counts the rows of the starting table (the number of rows, or the number of distinct primary keys such as COUNT(DISTINCT order_id)) before the join and again after it. If the counts differ, the join repeated or dropped rows.',
  [
    p('Counts rows (or distinct primary keys) of the starting table', /(count|number).{0,50}(rows|records|distinct|ids?|keys?|orders|customers)|row count|rows|distinct/),
    p('Compares before and after: a difference means rows were repeated or dropped', /(compar|differ(s|ent|ence)?\b|if (the )?(counts?|numbers?) (are |is )?(not|different|change)|before and after|not (the )?same|equal|\bafter\b)/)
  ]);

Q(68, 'Excel and SQL',
  'A customer ID appears once in the customers table and on three rows of the orders table. An XLOOKUP in the customers table looks up that ID in the orders table. How many of the three orders does the XLOOKUP return, and how many rows does a join of customers to orders return for that customer?',
  'XLOOKUP returns only one of the three orders (the first match). A join of customers to orders returns three rows for that customer, one for each matching order.',
  [
    p('XLOOKUP returns only one order (the first match)', /(\b1\b|\bone\b|first|single).{0,70}(xlookup|order|match|row)|xlookup.{0,70}(\b1\b|\bone\b|first|single|only)/),
    p('A join returns 3 rows (one per matching order)', /(join|joined).{0,90}(\b3\b|three)|(\b3\b|three).{0,70}(join|rows)/)
  ]);

Q(69, 'Excel and SQL',
  'A report is produced every month from new data. What advantage does a saved query have over a workbook of formulas?',
  'A saved query can simply be re-run on the new data, giving the same steps every month with little manual work. That makes the report repeatable and less error-prone and documents the logic, whereas a workbook of formulas has to be rebuilt, extended or re-pasted by hand each month.',
  [
    p('A saved query can be re-run on new data (repeatable)', /(re.?run|reuse|repeat|refresh|run again|same query|new data|automat|update|reproduc)/),
    p('Less manual work and fewer errors than rebuilding/pasting formulas', /(manual|error|consisten|time|effort|copy|paste|extend|rebuild|document|steps|mistake)/)
  ]);

Q(70, 'Excel and SQL',
  'An analysis starts from several large database tables and ends with a small summary table and a chart. Which steps are better done in SQL and which in Excel, and why?',
  'SQL is better for the heavy lifting on the large tables: filtering, joining and aggregating the data down to a small summary table, because the database handles large volumes quickly and the query is repeatable. Excel is better for the last steps on the small summary: formatting, further calculations, the chart and presentation, since a small table is easy to inspect and chart there.',
  [
    p('SQL: filter, join and aggregate the large tables', /(sql).{0,160}(join|filter|aggregat|group|large|big|heavy|reduc|summar|extract|clean)|(join|filter|aggregat|group).{0,110}sql/),
    p('Excel: the small summary, chart, formatting and presentation', /(excel).{0,160}(chart|small|format|present|visuali|final|summary|table|graph|explor)|(chart|visuali|format|present|graph).{0,110}excel/),
    p('Why: databases handle large volumes (Excel has limits) and a query is repeatable', /(too (large|big|many)|row limit|slow|memory|capacity|limit|efficient|fast|performance|volume|million|handle|reproducib|repeatab)/)
  ], 2);

/* Make the data available to Node for testing. */
if (typeof module !== 'undefined' && module.exports) { module.exports = QUESTIONS; }
