$p = 'C:\SARJOM_EXAM\frontend\src\lib\notes-pyq.ts'
$raw = [System.IO.File]::ReadAllText($p)

$part1Full = @{
  'laxmikanth-01-historical-background' = @(
    @{ id='h1-1'; heading='Company Rule (1773-1858)'; subTopic='Acts & Charters'; body='Regulating Act 1773 (Supreme Court at Calcutta, GG of Bengal), Pitt’s India Act 1784 (Board of Control vs Court of Directors), Charter Acts 1813 (trade monopoly ends, Christian missionaries), 1833 (GG of India, centralisation), 1853 (open competition for ICS).'; trapNote='1833 made GG of Bengal GG of India; 1858 ended Company rule.' },
    @{ id='h1-2'; heading='Crown Rule (1858-1947)'; subTopic='Councils & Acts'; body='GoI Act 1858 (Viceroy, Secretary of State), Councils Acts 1861/1892/1909 (Morley-Minto separate electorate), GoI Act 1919 (Montagu-Chelmsford dyarchy in provinces, bicameralism), GoI Act 1935 (federalism, provincial autonomy, RBI, Federal Court), Indian Independence Act 1947.'; trapNote='Separate electorate started in 1909; provincial dyarchy ended in 1935.' }
  )
  'laxmikanth-02-making-of-the-constitution' = @(
    @{ id='mc1-1'; heading='Constituent Assembly & Committees'; subTopic='Framing'; body='Cabinet Mission Plan (1946), indirect election + princely nominations, first meeting Dec 9, 1946 (Sachchidananda Sinha interim, Rajendra Prasad president), Objectives Resolution, Drafting Committee (Ambedkar).'; trapNote='Adopted Nov 26, 1949; commenced Jan 26, 1950.' },
    @{ id='mc1-2'; heading='Enforcement & Symbols'; subTopic='Exam Traps'; body='Partial enforcement on Nov 26, 1949 (Arts. 5, 6, 7, 8, 9, 60, 324, 366, 367, 379, 380, 388, 391, 392, 393); elephant as seal, Prem Behari Raizada calligraphy.'; trapNote='Assembly was not sovereign initially; it also worked as legislature.' }
  )
  'laxmikanth-03-concept-of-the-constitution' = @(
    @{ id='cc1-1'; heading='Constitutionalism & Separation'; subTopic='Theory'; body='Limits on arbitrary state power, rule of law, separation of powers (legislature, executive, judiciary), checks and balances, living constitution.'; trapNote='Constitution creates government power; constitutionalism limits it.' }
  )
  'laxmikanth-04-salient-features-of-the-constitution' = @(
    @{ id='sf1-1'; heading='Sources & Structural Blend'; subTopic='Features'; body='Lengthiest written constitution, borrowed provisions (GoI Act 1935, UK, US, Ireland, Canada, Australia), rigid-flexible mix, secularism, universal adult franchise, independent judiciary.'; trapNote='Judicial supremacy is US; parliamentary sovereignty is UK—India blends both.' }
  )
  'laxmikanth-05-preamble-of-the-constitution' = @(
    @{ id='pr1-1'; heading='Keywords & Ideals'; subTopic='Core Text'; body='Sovereign, Socialist, Secular, Democratic, Republic; Justice (social, economic, political), Liberty, Equality, Fraternity.'; trapNote='42nd Amendment (1976) added Socialist, Secular, Integrity.' },
    @{ id='pr1-2'; heading='Amendability & Judgments'; subTopic='Case Law'; body='Berubari Union (1960): not part; Kesavananda Bharati (1973): integral part & amendable under Art. 368 subject to basic structure.'; trapNote='Preamble is neither a source of power nor a prohibition on Parliament.' }
  )
  'laxmikanth-06-union-and-its-territory' = @(
    @{ id='ut1-1'; heading='Articles 1-4 & Reorganisation'; subTopic='Territorial Changes'; body='Union of States (Art. 1), admission/establishment of new states (Art. 2), alteration of boundaries/names via Parliament with ordinary majority (Art. 3); Dhar, JVP, Fazl Ali (SRC) commissions.'; trapNote='Ceding territory to a foreign state needs a constitutional amendment (9th Amendment).' }
  )
  'laxmikanth-07-citizenship' = @(
    @{ id='ct1-1'; heading='Constitutional & Statutory Rules'; subTopic='Arts. 5-11 & Act'; body='Arts. 5-11; Citizenship Act 1955 acquisition (birth, descent, registration, naturalisation, incorporation) and loss (renunciation, termination, deprivation); OCI vs NRI.'; trapNote='Parliament has exclusive power under Art. 11; single citizenship in India.' }
  )
  'laxmikanth-08-fundamental-rights' = @(
    @{ id='fr1-1'; heading='Equality & Freedoms (Arts. 14-22)'; subTopic='Core Articles'; body='Art. 14 rule of law, Arts. 15-16 equality, Art. 17 untouchability, Art. 18 abolition of titles, Art. 19 six freedoms, Art. 20 conviction protections, Art. 21 life & liberty, Art. 21A RTE.'; trapNote='Arts. 15, 16, 19, 29, 30 are citizens-only; Arts. 20 & 21 cannot be suspended.' },
    @{ id='fr1-2'; heading='Exploitation, Religion, Culture & Writs'; subTopic='Arts. 23-35'; body='Arts. 23-24 exploitation, Arts. 25-28 religion, Arts. 29-30 minorities, Art. 32 writs (Habeas Corpus, Mandamus, Prohibition, Certiorari, Quo-Warranto), Arts. 33-35 exceptions.'; trapNote='HC Art. 226 writ jurisdiction is wider than SC Art. 32.' }
  )
  'laxmikanth-09-directive-principles-of-state-policy' = @(
    @{ id='dp1-1'; heading='Classification & Amendments'; subTopic='Arts. 36-51'; body='Socialistic, Gandhian, Liberal-Intellectual principles; 42nd (Arts. 39A, 43A, 48A), 44th (Art. 38), 86th (Art. 45), 97th (Art. 43B).'; trapNote='Non-justiciable; Minerva Mills balanced FRs and DPSPs.' }
  )
  'laxmikanth-10-fundamental-duties' = @(
    @{ id='fd1-1'; heading='Article 51A & Evolution'; subTopic='Part IV-A'; body='Added by 42nd Amendment (1976) on Swaran Singh Committee; 11th duty added by 86th Amendment (2002); applies only to citizens.'; trapNote='Non-justiciable; Parliament can enforce via separate laws.' }
  )
  'laxmikanth-11-amendment-of-the-constitution' = @(
    @{ id='am1-1'; heading='Article 368 Procedure'; subTopic='Majorities'; body='Special majority (Art. 368) vs special majority + half-state ratification (federal features); no joint sitting for constitutional amendment bills.'; trapNote='24th Amendment made President assent mandatory.' }
  )
  'laxmikanth-12-basic-structure-of-the-constitution' = @(
    @{ id='bs1-1'; heading='Doctrine & Judgments'; subTopic='Judicial Review'; body='Kesavananda Bharati (1973), Indira Gandhi (1975), Minerva Mills (1980), Waman Rao (1981), IR Coelho (2007—Ninth Schedule review).'; trapNote='Not defined in the Constitution; evolved judicially.' }
  )
}

foreach ($slug in $part1Full.Keys) {
  $secs = ($part1Full[$slug] | ForEach-Object {
    '      { id: "' + $_.id + '", heading: "' + $_.heading + '", subTopic: "' + $_.subTopic + '", body: "' + $_.body + '", trapNote: "' + $_.trapNote + '" }'
  }) -join ",`n"
  $raw = [regex]::Replace($raw, '(?s)(slug:\s*"' + [regex]::Escape($slug) + '".*?sections:\s*\[).*?(\n\s*\])', '$1' + "`n" + $secs + '$2', 1)
}

[System.IO.File]::WriteAllText($p, $raw, (New-Object System.Text.UTF8Encoding($false)))
'Part 1 complete (12/12)'
